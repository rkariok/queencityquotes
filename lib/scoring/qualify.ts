import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  RATE_LIMIT_MAX_ATTEMPTS,
  RATE_LIMIT_WINDOW_MINUTES,
  SCORE_DEDUCTIONS,
  SCORE_QUALIFY_THRESHOLD,
} from "./constants";

export type LeadStatus =
  | "qualified"
  | "rejected_spam"
  | "rejected_out_of_area"
  | "rejected_invalid_contact"
  | "rejected_low_score";

export interface QualifyInput {
  supabase: SupabaseClient;
  requestId: string;
  ipAddress: string;
  honeypotValue: string | undefined; // must be empty; non-empty = bot
  zip: string;
  tradeId: string;
  budgetBandMinValueCents: number;
  tradeMinBudgetCents: number;
  timeline: string;
}

export interface QualifyResult {
  status: LeadStatus;
  score: number;
  rejectionReason?: string;
  honeypotTripped: boolean;
  /** If this request_id was already processed, the existing lead id — caller
   * should short-circuit and return the prior result instead of re-scoring. */
  duplicateOfLeadId?: string;
}

/**
 * Pure decision engine — no `leads` row is inserted here. Order matches the
 * plan: honeypot -> rate limit -> dedupe -> served-area -> budget scoring ->
 * composite score. The caller (submitLead action) does the leads insert and
 * routing using this result.
 */
export async function qualifyLead(input: QualifyInput): Promise<QualifyResult> {
  const { supabase } = input;

  // 1. Dedupe by request_id first — a retried submission shouldn't re-run
  // rate-limit/scoring at all, let alone risk a second charge downstream.
  const { data: existing } = await supabase
    .from("leads")
    .select("id")
    .eq("request_id", input.requestId)
    .maybeSingle();
  if (existing) {
    return {
      status: "qualified", // irrelevant — caller short-circuits on duplicateOfLeadId
      score: 0,
      honeypotTripped: false,
      duplicateOfLeadId: (existing as any).id,
    };
  }

  // 2. Honeypot — hidden field, real users never populate it.
  const honeypotTripped = !!input.honeypotValue && input.honeypotValue.length > 0;
  if (honeypotTripped) {
    return { status: "rejected_spam", score: 0, honeypotTripped: true, rejectionReason: "honeypot" };
  }

  // 3. Rate limit — log this attempt regardless of outcome, so the window stays accurate.
  await supabase.from("submission_attempts").insert({ ip_address: input.ipAddress });
  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60_000).toISOString();
  const { count } = await supabase
    .from("submission_attempts")
    .select("id", { count: "exact", head: true })
    .eq("ip_address", input.ipAddress)
    .gte("created_at", windowStart);
  if ((count ?? 0) > RATE_LIMIT_MAX_ATTEMPTS) {
    return { status: "rejected_spam", score: 0, honeypotTripped: false, rejectionReason: "rate_limited" };
  }

  // 4. Served-area check — zip must be in served_areas for this trade.
  const { data: area } = await supabase
    .from("served_areas")
    .select("id")
    .eq("trade_id", input.tradeId)
    .eq("zip", input.zip)
    .maybeSingle();
  if (!area) {
    return {
      status: "rejected_out_of_area",
      score: 0,
      honeypotTripped: false,
      rejectionReason: `zip ${input.zip} not in served_areas for trade`,
    };
  }

  // 5-6. Budget scoring + composite score. Format/contact validation (phone/email)
  // already happened via zod in the Server Action before this is called — a
  // format failure short-circuits before qualifyLead is ever invoked, so
  // reaching here means status is at worst rejected_low_score.
  let score = 100;
  if (input.budgetBandMinValueCents < input.tradeMinBudgetCents) {
    score -= SCORE_DEDUCTIONS.belowTradeMinBudget;
  }
  if (input.timeline === "just-researching") {
    score -= SCORE_DEDUCTIONS.justResearchingTimeline;
  }

  const status: LeadStatus = score >= SCORE_QUALIFY_THRESHOLD ? "qualified" : "rejected_low_score";
  return { status, score, honeypotTripped: false };
}
