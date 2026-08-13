import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe/client";
import { createServiceClient } from "@/lib/supabase/server";

/**
 * Async Stripe events the synchronous charge-attempt path can't see:
 * a delayed decline, a chargeback (charge.dispute.created — distinct from
 * this app's own lead_disputes table), or a detached payment method. Every
 * event is logged to stripe_webhook_events before any side effect, so a
 * failure mid-handler is still recoverable/replayable from the raw payload.
 */
export async function POST(req: NextRequest) {
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  const body = await req.text();
  let event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = createServiceClient();

  const { data: existing } = await supabase
    .from("stripe_webhook_events")
    .select("id")
    .eq("stripe_event_id", event.id)
    .maybeSingle();
  if (existing) {
    return NextResponse.json({ received: true }); // already processed — idempotent
  }

  await supabase.from("stripe_webhook_events").insert({
    stripe_event_id: event.id,
    event_type: event.type,
    payload: event as any,
  });

  switch (event.type) {
    case "payment_intent.succeeded": {
      const pi = event.data.object as any;
      const leadId = pi.metadata?.lead_id;
      if (leadId) {
        // Reconciliation: if the synchronous routing path's follow-up DB
        // write failed after this charge succeeded, this is the backstop
        // that still marks the lead sold instead of leaving a buyer charged
        // with no recorded sale.
        await supabase
          .from("leads")
          .update({ routing_status: "sold", stripe_charge_id: pi.id })
          .eq("id", leadId)
          .eq("routing_status", "pending_charge");
      }
      break;
    }
    case "payment_intent.payment_failed": {
      const pi = event.data.object as any;
      const leadId = pi.metadata?.lead_id;
      if (leadId) {
        await supabase.rpc("release_lead_claim", { p_lead_id: leadId });
      }
      break;
    }
    case "charge.dispute.created": {
      // A real chargeback via the buyer's card issuer — distinct from this
      // app's own lead_disputes table. Freeze the buyer pending review.
      const charge = event.data.object as any;
      const customerId = charge.customer;
      if (customerId) {
        await supabase.from("buyers").update({ is_active: false }).eq("stripe_customer_id", customerId);
      }
      break;
    }
    case "payment_method.detached": {
      const pm = event.data.object as any;
      await supabase
        .from("buyers")
        .update({ stripe_payment_method_id: null, payment_method_needs_reauth: true })
        .eq("stripe_payment_method_id", pm.id);
      break;
    }
  }

  await supabase
    .from("stripe_webhook_events")
    .update({ processed_at: new Date().toISOString() })
    .eq("stripe_event_id", event.id);

  return NextResponse.json({ received: true });
}
