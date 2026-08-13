import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { isAuthorizedCronRequest } from "@/lib/cron/auth";
import { routeAndBillLead } from "@/lib/routing/route";

const FRESHNESS_WINDOW_DAYS = 7;

/**
 * Unsold-lead recovery (audit finding): a lead with no matching buyer at
 * submission time doesn't just die — this re-attempts routing whenever a
 * new/updated buyer might now match, within a 7-day freshness window past
 * which the lead is considered too stale to resell. Run hourly.
 */
export async function GET(req: NextRequest) {
  if (!isAuthorizedCronRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServiceClient();
  const freshSince = new Date(Date.now() - FRESHNESS_WINDOW_DAYS * 86_400_000).toISOString();

  const { data: unsoldLeads } = await supabase
    .from("leads")
    .select("id, trade_id, budget_band_id, zip")
    .eq("routing_status", "no_buyer_matched")
    .gte("created_at", freshSince)
    .limit(100);

  let resold = 0;
  for (const lead of unsoldLeads ?? []) {
    const { data: pricing } = await supabase
      .from("trade_pricing")
      .select("price_cents")
      .eq("trade_id", lead.trade_id)
      .eq("budget_band_id", lead.budget_band_id)
      .single();
    if (!pricing) continue;

    const outcome = await routeAndBillLead({
      supabase,
      leadId: lead.id,
      tradeId: lead.trade_id,
      budgetBandId: lead.budget_band_id,
      zip: lead.zip,
      priceCents: pricing.price_cents,
    });
    if (outcome === "sold") resold++;
  }

  return NextResponse.json({ checked: unsoldLeads?.length ?? 0, resold });
}
