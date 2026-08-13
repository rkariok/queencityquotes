"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createServiceClient } from "@/lib/supabase/server";
import {
  leadSubmissionSchema,
  validateTradeDetails,
  type LeadSubmission,
} from "@/lib/validation/schemas";
import { qualifyLead } from "@/lib/scoring/qualify";
import { routeAndBillLead } from "@/lib/routing/route";

export type SubmitLeadResult =
  | { ok: true }
  | { ok: false; reason: "out_of_area" | "invalid" | "error"; message: string };

/**
 * The full pipeline in one place, per the plan: submit -> qualify ->
 * route/bill -> redirect. Honeypot/rate-limit rejections still return
 * `ok: true` (a generic-looking success) so a bot gets no signal it was
 * caught — everything else gets an honest, specific message.
 */
export async function submitLead(input: LeadSubmission): Promise<SubmitLeadResult> {
  const parsed = leadSubmissionSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, reason: "invalid", message: "Please check the highlighted fields." };
  }
  const data = parsed.data;

  const tradeDetailsCheck = validateTradeDetails(data.tradeSlug, data.tradeDetails);
  if (!tradeDetailsCheck.success) {
    return { ok: false, reason: "invalid", message: "Please check the project details." };
  }

  const headerList = await headers();
  const ipAddress =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headerList.get("x-real-ip") ??
    "unknown";
  const userAgent = headerList.get("user-agent") ?? "unknown";

  const supabase = createServiceClient();

  const { data: trade } = await supabase
    .from("trades")
    .select("id, min_budget_cents")
    .eq("slug", data.tradeSlug)
    .single();
  if (!trade) {
    return { ok: false, reason: "error", message: "Something went wrong. Please try again." };
  }

  const { data: bands } = await supabase
    .from("budget_bands")
    .select("id, min_value_cents, sort_order")
    .eq("trade_id", trade.id)
    .order("sort_order", { ascending: true });
  const band = bands?.[data.budgetBandIndex];
  if (!band) {
    return { ok: false, reason: "invalid", message: "Please select a budget range." };
  }

  const { data: pricing } = await supabase
    .from("trade_pricing")
    .select("price_cents")
    .eq("trade_id", trade.id)
    .eq("budget_band_id", band.id)
    .single();

  const qualifyResult = await qualifyLead({
    supabase,
    requestId: data.requestId,
    ipAddress,
    honeypotValue: data.honeypot,
    zip: data.zip,
    tradeId: trade.id,
    budgetBandMinValueCents: band.min_value_cents,
    tradeMinBudgetCents: trade.min_budget_cents,
    timeline: data.timeline,
  });

  if (qualifyResult.duplicateOfLeadId) {
    redirect(`/thank-you?trade=${data.tradeSlug}`); // idempotent retry — no re-insert, no re-charge
  }

  if (qualifyResult.status === "rejected_out_of_area") {
    return {
      ok: false,
      reason: "out_of_area",
      message: "We're sorry, we don't currently serve your area for this trade.",
    };
  }

  const now = new Date().toISOString();
  const { data: inserted } = await supabase
    .from("leads")
    .insert({
      request_id: data.requestId,
      trade_id: trade.id,
      budget_band_id: band.id,
      full_name: data.fullName,
      phone: data.phone,
      email: data.email,
      zip: data.zip,
      timeline: data.timeline,
      trade_details: tradeDetailsCheck.data as any,
      score: qualifyResult.score,
      status: qualifyResult.status,
      rejection_reason: qualifyResult.rejectionReason ?? null,
      honeypot_tripped: qualifyResult.honeypotTripped,
      consent_tcpa: data.consentTcpa,
      consent_timestamp: now,
      consent_ip: ipAddress,
      consent_user_agent: userAgent,
      ip_address: ipAddress,
      user_agent: userAgent,
      source_page: `/${data.tradeSlug}`,
      utm_source: data.utmSource ?? null,
      utm_medium: data.utmMedium ?? null,
      utm_campaign: data.utmCampaign ?? null,
      // Retention policy: rejected/spam leads purge PII sooner than sold ones.
      pii_purge_at: new Date(
        Date.now() + (qualifyResult.status === "qualified" ? 550 : 90) * 86_400_000
      ).toISOString(),
    })
    .select("id")
    .single();

  if (!inserted) {
    return { ok: false, reason: "error", message: "Something went wrong. Please try again." };
  }

  if (qualifyResult.status === "qualified" && pricing) {
    await routeAndBillLead({
      supabase,
      leadId: inserted.id,
      tradeId: trade.id,
      budgetBandId: band.id,
      zip: data.zip,
      priceCents: pricing.price_cents,
    });
  }

  redirect(`/thank-you?trade=${data.tradeSlug}`);
}
