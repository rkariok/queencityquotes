"use server";

import { createServiceClient } from "@/lib/supabase/server";
import { createAuthServerClient } from "@/lib/supabase/auth-server";
import { buyerSignupSchema, buyerFilterSchema, disputeSchema } from "@/lib/validation/schemas";
import { submitDispute } from "@/lib/disputes/resolve";
import { getStripe } from "@/lib/stripe/client";

/** Called right after Supabase Auth signup completes client-side — creates
 * the buyers row and gives the standard 2-free-lead onboarding incentive. */
export async function createBuyerProfile(input: {
  authUserId: string;
  companyName: string;
  contactName?: string;
  email: string;
  phone?: string;
  licenseNumber?: string;
}) {
  const parsed = buyerSignupSchema.safeParse(input);
  if (!parsed.success) throw new Error("Invalid signup data");

  const supabase = createServiceClient();
  const { error } = await supabase.from("buyers").insert({
    auth_user_id: input.authUserId,
    company_name: parsed.data.companyName,
    contact_name: parsed.data.contactName ?? null,
    email: parsed.data.email,
    phone: parsed.data.phone ?? null,
    license_number: parsed.data.licenseNumber ?? null,
    free_leads_remaining: 2,
    // license_verified_manually defaults false — the plan's legal-audit gate:
    // no lead routes to this buyer until an operator manually verifies their
    // NC license (NCLBGC public lookup) and flips this true.
  });
  if (error) throw new Error(error.message);
}

export async function upsertBuyerFilter(input: {
  buyerId: string;
  tradeSlug: string;
  servedZipPrefixes: string[];
  minBudgetBandIndex: number;
  dailyCap: number | null;
}) {
  const parsed = buyerFilterSchema.safeParse({
    tradeSlug: input.tradeSlug,
    servedZipPrefixes: input.servedZipPrefixes,
    minBudgetBandIndex: input.minBudgetBandIndex,
    dailyCap: input.dailyCap,
  });
  if (!parsed.success) throw new Error("Invalid filter data");

  const supabase = await createAuthServerClient(); // RLS-scoped: buyer can only write their own rows

  const { data: trade } = await supabase.from("trades").select("id").eq("slug", input.tradeSlug).single();
  if (!trade) throw new Error("Unknown trade");

  const { data: bands } = await supabase
    .from("budget_bands")
    .select("id, sort_order")
    .eq("trade_id", trade.id)
    .order("sort_order", { ascending: true });
  const band = bands?.[input.minBudgetBandIndex];
  if (!band) throw new Error("Invalid budget band");

  const { error } = await supabase.from("buyer_filters").upsert(
    {
      buyer_id: input.buyerId,
      trade_id: trade.id,
      served_zip_prefixes: parsed.data.servedZipPrefixes,
      min_budget_band_id: band.id,
      daily_cap: parsed.data.dailyCap,
      is_active: true,
    },
    { onConflict: "buyer_id,trade_id" }
  );
  if (error) throw new Error(error.message);
}

export async function submitDisputeAction(input: { leadId: string; buyerId: string; category: string }) {
  const parsed = disputeSchema.safeParse(input);
  if (!parsed.success) throw new Error("Invalid dispute");
  const supabase = createServiceClient(); // dispute adjudication needs service-role (cross-checks buyer_filters/other leads)
  return submitDispute({ supabase, leadId: parsed.data.leadId, buyerId: input.buyerId, category: parsed.data.category });
}

/** Creates a Stripe SetupIntent so the buyer can save a card for future
 * off-session charges, without charging anything now. */
export async function createSetupIntentForBuyer(buyerId: string) {
  const supabase = createServiceClient();
  const { data: buyer } = await supabase.from("buyers").select("email, stripe_customer_id").eq("id", buyerId).single();
  if (!buyer) throw new Error("Buyer not found");

  const stripe = getStripe();
  let customerId = buyer.stripe_customer_id;
  if (!customerId) {
    const customer = await stripe.customers.create({ email: buyer.email });
    customerId = customer.id;
    await supabase.from("buyers").update({ stripe_customer_id: customerId }).eq("id", buyerId);
  }

  const setupIntent = await stripe.setupIntents.create({
    customer: customerId,
    usage: "off_session", // critical: matches the routing engine's later off-session charge
  });
  return { clientSecret: setupIntent.client_secret, customerId };
}
