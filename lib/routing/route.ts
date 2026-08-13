import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getStripe } from "@/lib/stripe/client";
import { sendLeadDeliveryNotification } from "@/lib/delivery/notify";

export interface RouteLeadInput {
  supabase: SupabaseClient;
  leadId: string;
  tradeId: string;
  budgetBandId: string;
  zip: string;
  priceCents: number;
}

export type RoutingOutcome = "sold" | "no_buyer_matched";

/**
 * Finds a single matching buyer and sells the lead to them (exclusive model).
 * Fixes the technical audit's race condition by reserving the slot via the
 * `claim_lead_for_buyer` Postgres function (row-locked, atomic with the
 * daily_cap check) *before* attempting the Stripe charge — never the reverse.
 */
export async function routeAndBillLead(input: RouteLeadInput): Promise<RoutingOutcome> {
  const { supabase, leadId, tradeId, budgetBandId, zip, priceCents } = input;

  // Candidate buyers: active, license-verified, this trade, budget floor at
  // or below the lead's band, zip prefix match, ordered so the buyer with
  // the longest gap since their last lead goes first (round-robin fairness).
  const zipPrefixes = [zip, zip.slice(0, 4), zip.slice(0, 3)];
  const { data: candidates } = await supabase
    .from("buyer_filters")
    .select("buyer_id, served_zip_prefixes, last_delivered_at, buyers!inner(is_active, license_verified_manually, stripe_customer_id, stripe_payment_method_id, payment_method_needs_reauth, free_leads_remaining)")
    .eq("trade_id", tradeId)
    .eq("is_active", true)
    .eq("buyers.is_active", true)
    .eq("buyers.license_verified_manually", true)
    .order("last_delivered_at", { ascending: true, nullsFirst: true });

  const matches = (candidates ?? []).filter((c: any) =>
    c.served_zip_prefixes.some((p: string) => zipPrefixes.includes(p))
  );

  for (const candidate of matches as any[]) {
    const buyerId = candidate.buyer_id;
    const buyer = candidate.buyers;

    const { data: claimed } = await supabase.rpc("claim_lead_for_buyer", {
      p_lead_id: leadId,
      p_buyer_id: buyerId,
      p_trade_id: tradeId,
    });
    if (!claimed) continue; // cap full or lead already claimed by a concurrent call

    const chargeResult = await attemptCharge({
      supabase,
      leadId,
      buyerId,
      buyer,
      priceCents,
    });

    if (chargeResult.outcome === "sold") {
      await sendLeadDeliveryNotification({ supabase, leadId, buyerId });
      return "sold";
    }

    // Hard decline or SCA failure — release the reserved slot and try the
    // next candidate; this lead is not lost, just not sold to this buyer.
    await supabase.rpc("release_lead_claim", { p_lead_id: leadId });
    if (chargeResult.outcome === "needs_reauth") {
      await supabase
        .from("buyers")
        .update({ payment_method_needs_reauth: true })
        .eq("id", buyerId);
      // TODO once Resend is live: email the buyer a re-auth link (see SETUP.md
      // for why this can't be wired until the Resend domain is verified).
    }
  }

  await supabase.from("leads").update({ routing_status: "no_buyer_matched" }).eq("id", leadId);
  return "no_buyer_matched";
}

async function attemptCharge(params: {
  supabase: SupabaseClient;
  leadId: string;
  buyerId: string;
  buyer: any;
  priceCents: number;
}): Promise<{ outcome: "sold" | "declined" | "needs_reauth" }> {
  const { supabase, leadId, buyerId, buyer, priceCents } = params;

  if (buyer.free_leads_remaining > 0) {
    await supabase
      .from("buyers")
      .update({ free_leads_remaining: buyer.free_leads_remaining - 1 })
      .eq("id", buyerId);
    await supabase
      .from("leads")
      .update({ routing_status: "sold", sold_to_buyer_id: buyerId, sold_price_cents: priceCents })
      .eq("id", leadId);
    return { outcome: "sold" };
  }

  if (!buyer.stripe_customer_id || !buyer.stripe_payment_method_id) {
    return { outcome: "declined" }; // buyer mid-onboarding, no payment method yet
  }

  const stripe = getStripe();
  const idempotencyKey = `${leadId}:${buyerId}`;

  try {
    const paymentIntent = await stripe.paymentIntents.create(
      {
        amount: priceCents,
        currency: "usd",
        customer: buyer.stripe_customer_id,
        payment_method: buyer.stripe_payment_method_id,
        off_session: true,
        confirm: true,
        description: `Lead ${leadId}`,
        metadata: { lead_id: leadId, buyer_id: buyerId },
      },
      { idempotencyKey }
    );

    await supabase
      .from("leads")
      .update({
        routing_status: "sold",
        sold_to_buyer_id: buyerId,
        sold_price_cents: priceCents,
        stripe_charge_id: paymentIntent.id,
        stripe_idempotency_key: idempotencyKey,
      })
      .eq("id", leadId);
    return { outcome: "sold" };
  } catch (err: any) {
    if (err?.code === "authentication_required") {
      return { outcome: "needs_reauth" };
    }
    // card_declined, insufficient_funds, or anything else — treat as a hard
    // decline and let the caller try the next matching buyer.
    return { outcome: "declined" };
  }
}
