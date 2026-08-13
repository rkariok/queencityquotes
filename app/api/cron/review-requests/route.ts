import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { isAuthorizedCronRequest } from "@/lib/cron/auth";
import { sendReviewRequest } from "@/lib/delivery/notify";

const REVIEW_DELAY_DAYS = 4; // within the plan's "3-5 days" window

// PLACEHOLDER — replace with the real Google Business Profile review link
// once GBP verification completes (see SETUP.md).
const GBP_REVIEW_URL = "https://g.page/r/PLACEHOLDER/review";

/** Review-generation follow-up (plan: "the single highest-leverage lever
 * after GBP completeness"). Run daily; sends once per lead via a marker
 * column check to avoid duplicate asks. */
export async function GET(req: NextRequest) {
  if (!isAuthorizedCronRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServiceClient();
  const targetDate = new Date(Date.now() - REVIEW_DELAY_DAYS * 86_400_000);
  const windowStart = new Date(targetDate.getTime() - 86_400_000).toISOString();
  const windowEnd = targetDate.toISOString();

  const { data: leads } = await supabase
    .from("leads")
    .select("id")
    .eq("routing_status", "sold")
    .gte("created_at", windowStart)
    .lt("created_at", windowEnd)
    .limit(100);

  let sent = 0;
  for (const lead of leads ?? []) {
    await sendReviewRequest({ supabase, leadId: lead.id, gbpReviewUrl: GBP_REVIEW_URL });
    sent++;
  }

  return NextResponse.json({ sent });
}
