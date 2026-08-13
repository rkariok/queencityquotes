import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getResend, FROM_EMAIL } from "@/lib/resend/client";
import { sendSms } from "@/lib/twilio/client";

/**
 * Notifies a buyer their purchased lead is ready. Email + SMS, matching the
 * plan's dual-channel spec — most small trade contractors have no CRM/API,
 * so both channels are sent regardless (not a fallback chain).
 * Each send is wrapped independently: a failure on one channel never blocks
 * the other or the caller — this is a notification, not the sale itself,
 * which already committed before this runs.
 */
export async function sendLeadDeliveryNotification(params: {
  supabase: SupabaseClient;
  leadId: string;
  buyerId: string;
}) {
  const { supabase, leadId, buyerId } = params;

  const [{ data: lead }, { data: buyer }] = await Promise.all([
    supabase.from("leads").select("*, trades(name)").eq("id", leadId).single(),
    supabase.from("buyers").select("email, phone, company_name").eq("id", buyerId).single(),
  ]);
  if (!lead || !buyer) return;

  const tradeName = (lead as any).trades?.name ?? "project";
  const subject = `New ${tradeName} lead: ${lead.zip}`;
  const body = [
    `You've been matched with a new exclusive ${tradeName} lead in ${lead.zip}.`,
    ``,
    `Name: ${lead.full_name}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Timeline: ${lead.timeline}`,
    ``,
    `This lead was matched to you and only you — see your dashboard for full project details.`,
  ].join("\n");

  try {
    await getResend().emails.send({
      from: FROM_EMAIL,
      to: buyer.email,
      subject,
      text: body,
    });
  } catch {
    // logged via Sentry once wired (see SETUP.md) — email failure doesn't block SMS
  }

  if (buyer.phone) {
    try {
      await sendSms(buyer.phone, `${subject}\n${lead.full_name} — ${lead.phone}. Full details in your dashboard.`);
    } catch {
      // A2P 10DLC not yet registered surfaces here as a delivery failure, not a thrown config error
    }
  }
}

/** Post-sale review-request follow-up, sent 3-5 days after a lead was routed. */
export async function sendReviewRequest(params: {
  supabase: SupabaseClient;
  leadId: string;
  gbpReviewUrl: string;
}) {
  const { supabase, leadId, gbpReviewUrl } = params;
  const { data: lead } = await supabase
    .from("leads")
    .select("full_name, email, phone, sold_to_buyer_id, buyers(company_name)")
    .eq("id", leadId)
    .single();
  if (!lead) return;

  const buyerName = (lead as any).buyers?.company_name ?? "the contractor";
  const message = `Hi ${lead.full_name}, how did it go with ${buyerName}? Mind leaving a quick review? ${gbpReviewUrl}`;

  try {
    await getResend().emails.send({
      from: FROM_EMAIL,
      to: lead.email,
      subject: "How did it go?",
      text: message,
    });
  } catch {
    /* see above */
  }
  if (lead.phone) {
    try {
      await sendSms(lead.phone, message);
    } catch {
      /* see above */
    }
  }
}
