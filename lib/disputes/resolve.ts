import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { emailSchema, phoneSchema } from "@/lib/validation/schemas";
import { DISPUTE_RATE_REVIEW_THRESHOLD, DISPUTE_WINDOW_HOURS } from "@/lib/scoring/constants";

export type DisputeCategory = "disconnected_contact" | "wrong_area" | "wrong_trade" | "duplicate";
export type DisputeResolution = "auto_approved" | "auto_denied" | "manual_review";

export async function submitDispute(params: {
  supabase: SupabaseClient;
  leadId: string;
  buyerId: string;
  category: DisputeCategory;
}): Promise<{ status: DisputeResolution; note: string }> {
  const { supabase, leadId, buyerId, category } = params;

  const { data: lead } = await supabase.from("leads").select("*").eq("id", leadId).single();
  if (!lead || lead.sold_to_buyer_id !== buyerId) {
    throw new Error("Lead not found or not sold to this buyer");
  }

  const submittedAt = new Date();
  const windowExpiresAt = new Date(submittedAt.getTime() + DISPUTE_WINDOW_HOURS * 3_600_000);

  // Gaming-risk guard: if this buyer's dispute rate is already high, force
  // manual review regardless of category — narrow categories are still
  // gameable by a buyer who stalls contacting a lead until it's plausible.
  const { count: soldCount } = await supabase
    .from("leads")
    .select("id", { count: "exact", head: true })
    .eq("sold_to_buyer_id", buyerId);
  const { count: disputeCount } = await supabase
    .from("lead_disputes")
    .select("id", { count: "exact", head: true })
    .eq("buyer_id", buyerId);
  const disputeRate = soldCount ? (disputeCount ?? 0) / soldCount : 0;

  let status: DisputeResolution;
  let note: string;
  let creditCents: number | null = null;

  if (disputeRate > DISPUTE_RATE_REVIEW_THRESHOLD) {
    status = "manual_review";
    note = `Buyer dispute rate (${(disputeRate * 100).toFixed(0)}%) exceeds the auto-approve threshold — routed to manual review regardless of category.`;
  } else {
    const check = await checkCategory(supabase, lead, category);
    status = check.approved ? "auto_approved" : check.decidable ? "auto_denied" : "manual_review";
    note = check.note;
    if (check.approved) creditCents = lead.sold_price_cents ?? 0;
  }

  await supabase.from("lead_disputes").insert({
    lead_id: leadId,
    buyer_id: buyerId,
    category,
    submitted_at: submittedAt.toISOString(),
    window_expires_at: windowExpiresAt.toISOString(),
    status,
    resolution_note: note,
    credit_cents: creditCents,
    resolved_at: status === "manual_review" ? null : new Date().toISOString(),
  });

  if (creditCents) {
    const { data: buyer } = await supabase
      .from("buyers")
      .select("credit_balance_cents")
      .eq("id", buyerId)
      .single();
    await supabase
      .from("buyers")
      .update({ credit_balance_cents: (buyer?.credit_balance_cents ?? 0) + creditCents })
      .eq("id", buyerId);
  }

  return { status, note };
}

async function checkCategory(
  supabase: SupabaseClient,
  lead: any,
  category: DisputeCategory
): Promise<{ approved: boolean; decidable: boolean; note: string }> {
  switch (category) {
    case "disconnected_contact": {
      const phoneOk = phoneSchema.safeParse(lead.phone).success;
      const emailOk = emailSchema.safeParse(lead.email).success;
      if (!phoneOk || !emailOk) {
        return { approved: true, decidable: true, note: "Contact info fails re-validation." };
      }
      return { approved: false, decidable: true, note: "Contact info re-validates as well-formed." };
    }
    case "wrong_area":
    case "wrong_trade": {
      const { data: filter } = await supabase
        .from("buyer_filters")
        .select("served_zip_prefixes, trade_id")
        .eq("buyer_id", lead.sold_to_buyer_id)
        .eq("trade_id", lead.trade_id)
        .maybeSingle();
      if (!filter) {
        return { approved: true, decidable: true, note: "No matching buyer_filters row for this trade — routing error." };
      }
      const zipPrefixes = [lead.zip, lead.zip.slice(0, 4), lead.zip.slice(0, 3)];
      const inArea = filter.served_zip_prefixes.some((p: string) => zipPrefixes.includes(p));
      if (category === "wrong_area" && !inArea) {
        return { approved: true, decidable: true, note: "Lead ZIP genuinely outside the buyer's served_zip_prefixes." };
      }
      return { approved: false, decidable: true, note: "Lead matches the buyer's own stated filters at time of sale." };
    }
    case "duplicate": {
      const { count } = await supabase
        .from("leads")
        .select("id", { count: "exact", head: true })
        .eq("phone", lead.phone)
        .eq("email", lead.email)
        .neq("id", lead.id)
        .not("sold_to_buyer_id", "is", null)
        .gte("created_at", new Date(Date.now() - 24 * 3_600_000).toISOString());
      if ((count ?? 0) > 0) {
        return { approved: true, decidable: true, note: "Same phone+email sold as another lead within 24h." };
      }
      return { approved: false, decidable: true, note: "No matching duplicate found within the 24h window." };
    }
    default:
      return { approved: false, decidable: false, note: "Unrecognized category." };
  }
}
