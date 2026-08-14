"use client";

import { useState } from "react";
import Link from "next/link";
import { ProgressBar } from "@/components/ProgressBar";
import { TapSelect } from "@/components/TapSelect";
import { Honeypot } from "@/components/Honeypot";
import { TIMELINE_OPTIONS, type TradeSlug } from "@/lib/domain/trades";
import { TRADE_FIELD_REGISTRY } from "@/components/forms/registry";
import { submitLead } from "@/actions/submitLead";

export interface BudgetBandOption {
  label: string;
}

/**
 * `tradeSlug` selects the trade-specific field component/completeness check
 * from TRADE_FIELD_REGISTRY internally — a Server Component page can't pass
 * functions/components as props across the RSC boundary into this Client
 * Component, so the lookup has to happen in here, not be passed in.
 */
export function LeadForm({
  tradeSlug,
  budgetBands,
  defaultZip,
}: {
  tradeSlug: TradeSlug;
  budgetBands: BudgetBandOption[];
  /** Pre-fills ZIP on town-specific landing pages — one less field for the
   * homeowner to fill in, small conversion lift, still fully editable. */
  defaultZip?: string;
}) {
  const { Component: TradeFields, isComplete: isTradeDetailsComplete } = TRADE_FIELD_REGISTRY[tradeSlug];

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requestId] = useState(() => crypto.randomUUID());

  const [tradeDetails, setTradeDetails] = useState<Record<string, string | undefined>>({});
  const [zip, setZip] = useState(defaultZip ?? "");
  const [timeline, setTimeline] = useState<string>();
  const [budgetBandIndex, setBudgetBandIndex] = useState<number>();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const zipValid = /^\d{5}$/.test(zip);
  const step1Complete = zipValid && isTradeDetailsComplete(tradeDetails);
  const step2Complete = !!timeline && budgetBandIndex !== undefined;
  const step3Complete = fullName.trim().length >= 2 && phone.length >= 10 && email.includes("@") && consent;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const result = await submitLead({
        requestId,
        tradeSlug,
        zip,
        tradeDetails: tradeDetails as Record<string, string>,
        timeline: timeline as any,
        budgetBandIndex: budgetBandIndex!,
        fullName,
        phone,
        email,
        consentTcpa: true,
        honeypot,
      });
      if (result && !result.ok) {
        setError(result.message);
        setSubmitting(false);
      }
      // On success the server action redirects — no further client handling needed.
    } catch (err: any) {
      // Next.js redirect() throws internally on success — rethrow anything
      // that isn't that so a real error still surfaces to the user.
      if (err?.digest?.startsWith?.("NEXT_REDIRECT")) throw err;
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <ProgressBar step={step} totalSteps={3} />
      <Honeypot value={honeypot} onChange={setHoneypot} />

      {step === 1 && (
        <div className="space-y-5">
          <h2 className="text-lg font-semibold text-gray-900">Tell us about your project</h2>
          <TradeFields value={tradeDetails} onChange={setTradeDetails} />
          <div>
            <label htmlFor="zip" className="mb-2 block text-sm font-medium text-gray-900">
              ZIP code
            </label>
            <input
              id="zip"
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={zip}
              onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base"
              placeholder="28105"
            />
          </div>
          <button
            type="button"
            disabled={!step1Complete}
            onClick={() => setStep(2)}
            className="w-full rounded-lg bg-brand px-4 py-3 font-semibold text-white disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <h2 className="text-lg font-semibold text-gray-900">Timeline &amp; budget</h2>
          <div>
            <p className="mb-2 text-sm font-medium text-gray-900">When are you looking to start?</p>
            <TapSelect
              name="timeline"
              value={timeline as any}
              onChange={setTimeline}
              options={TIMELINE_OPTIONS as any}
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-gray-900">What's your budget range?</p>
            <TapSelect
              name="budgetBand"
              value={budgetBandIndex !== undefined ? String(budgetBandIndex) : undefined}
              onChange={(v) => setBudgetBandIndex(Number(v))}
              options={budgetBands.map((b, i) => ({ value: String(i), label: b.label }))}
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!step2Complete}
              onClick={() => setStep(3)}
              className="flex-1 rounded-lg bg-brand px-4 py-3 font-semibold text-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <h2 className="text-lg font-semibold text-gray-900">Where should we send your quote?</h2>
          <div>
            <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-gray-900">
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base"
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-900">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-900">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base"
            />
          </div>

          <p className="text-xs text-gray-500">
            Free, no-obligation quote. We don't sell your info to more than one contractor.
          </p>

          <label className="flex items-start gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1"
            />
            <span>
              By submitting, you agree to our{" "}
              <Link href="/terms" className="underline" target="_blank">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline" target="_blank">
                Privacy Policy
              </Link>
              , and to be contacted by the matched contractor via phone, text, and email about
              your project, including by automated means. Message/data rates may apply. Consent is
              not a condition of purchase.
            </span>
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={!step3Complete || submitting}
              className="flex-1 rounded-lg bg-brand px-4 py-3 font-semibold text-white disabled:opacity-40"
            >
              {submitting ? "Submitting…" : "Get my free quote"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
