"use client";

import { useState } from "react";
import { createSetupIntentForBuyer } from "@/actions/buyerActions";

/**
 * Minimal placeholder — a full Stripe Elements card-capture flow needs
 * @stripe/react-stripe-js's <Elements>/<PaymentElement> wired to the
 * publishable key, which isn't set until the Stripe account exists (see
 * SETUP.md). This starts the SetupIntent so the plumbing is provably wired
 * end-to-end; swap in <PaymentElement> once STRIPE_PUBLISHABLE_KEY is set.
 */
export function PaymentMethodCard({
  buyerId,
  hasPaymentMethod,
}: {
  buyerId: string;
  hasPaymentMethod: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "ready">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleStart() {
    setStatus("loading");
    try {
      await createSetupIntentForBuyer(buyerId);
      setStatus("ready");
      setMessage(
        "Payment setup started — card entry UI goes live once the Stripe account is connected (see SETUP.md)."
      );
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message ?? "Stripe isn't connected yet — see SETUP.md.");
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-gray-900">Payment method</h3>
      {hasPaymentMethod ? (
        <p className="mt-2 text-sm text-gray-600">Card on file.</p>
      ) : (
        <>
          <p className="mt-2 text-sm text-gray-600">
            Add a card so leads can be delivered automatically once you've used your free ones.
          </p>
          <button
            onClick={handleStart}
            disabled={status === "loading"}
            className="mt-3 rounded-lg border border-brand px-4 py-2 text-sm font-semibold text-brand disabled:opacity-40"
          >
            {status === "loading" ? "Starting…" : "Add payment method"}
          </button>
          {message && <p className="mt-2 text-xs text-gray-500">{message}</p>}
        </>
      )}
    </div>
  );
}
