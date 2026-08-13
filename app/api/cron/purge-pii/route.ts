import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { isAuthorizedCronRequest } from "@/lib/cron/auth";

/** PII retention job (plan section: "PII retention"). Nulls PII fields on
 * leads past their pii_purge_at date — 90 days for rejected/spam leads, ~18
 * months for sold ones — keeping aggregate/analytics fields intact. Run daily. */
export async function GET(req: NextRequest) {
  if (!isAuthorizedCronRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("leads")
    .update({
      full_name: "[purged]",
      phone: "[purged]",
      email: "[purged]",
      ip_address: null,
      user_agent: null,
      consent_ip: null,
      consent_user_agent: null,
    })
    .lt("pii_purge_at", new Date().toISOString())
    .neq("full_name", "[purged]")
    .select("id");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ purged: data?.length ?? 0 });
}
