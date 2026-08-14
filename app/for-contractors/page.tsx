import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/app/layout";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Exclusive Fencing, Deck & Flooring Leads for Contractors — Charlotte, NC",
  description:
    "Exclusive, not shared — you're the only contractor who sees each lead. First 2 free. Fast, fair dispute credits. No calls, no contracts, no pressure.",
};

const FEATURES = [
  {
    title: "Exclusive, never shared",
    body: "Every lead goes to one contractor — you — not four or five competitors racing to call first. The industry's shared-lead model is why contractors have soured on Angi/HomeAdvisor; we built this the other way on purpose.",
  },
  {
    title: "Your first 2 leads are free",
    body: "See the quality before you pay for anything. No card required to see how it works.",
  },
  {
    title: "Fast, fair dispute credits",
    body: "Disconnected number, wrong area, wrong trade, or a genuine duplicate — approved automatically, same day, credited straight to your balance. No 14-day waits, no denied-for-no-reason.",
  },
  {
    title: "No contracts, no monthly fees",
    body: "Set your coverage area, trade, and budget floor once. Pay only for the leads you actually receive.",
  },
];

const FAQS = [
  {
    q: "Is this actually exclusive, or will you sell my area to other contractors too?",
    a: "Each individual lead goes to exactly one contractor — never more than one. Other verified contractors can cover the same trade and ZIP as you, but any single lead only ever routes to one of you, chosen by who's gone longest without a lead, so it stays fair. What you're buying is exclusivity per lead, not a monopoly on the ZIP code.",
  },
  {
    q: "What happens when I dispute a bad lead — do you actually pay it out?",
    a: "You have 72 hours to dispute a lead as a disconnected number/email, wrong area, wrong trade, or a duplicate. Most disputes are decided automatically against objective checks — re-validating the contact info, checking against your own stated coverage filters, or checking for the same contact sold twice within 24 hours — and an approved credit lands in your account balance the same day, no waiting on a human. Anything the system can't decide cleanly gets a manual review instead of an automatic denial.",
  },
  {
    q: "Why are the first 2 leads free — what's the catch?",
    a: "No catch, no card required. It's how you verify the lead quality before you ever pay us anything. The only gate is your NC contractor license passing manual verification, which is required before any lead — free or paid — routes to you.",
  },
  {
    q: "Do you take a cut of the job, or charge a monthly fee?",
    a: "Neither. It's pay-per-lead only — you're charged when a lead is actually delivered to you, nothing before and nothing after. No contract, no percentage of what you close, no software fee.",
  },
  {
    q: "How do you decide which contractor gets a given lead?",
    a: "The routing engine matches on trade, ZIP, and your budget floor in real time. When more than one verified contractor qualifies for the same lead, it goes to whoever has gone the longest since their last lead — so leads don't pile up with one buyer while others sit idle.",
  },
];

const HOW_IT_WORKS = [
  {
    title: "Homeowner submits a request",
    body: "A 3-step form — project details, budget range, contact info last.",
  },
  {
    title: "We verify your license",
    body: "NC contractor license checked manually, usually within one business day.",
  },
  {
    title: "We match by trade, ZIP & budget",
    body: "The lead routes to one matching, verified buyer in your coverage area.",
  },
  {
    title: "You're billed only if it's yours",
    body: "No charge until a lead is actually delivered to you, exclusively.",
  },
];

export default function ForContractorsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Contractor Lead Generation",
            areaServed: "Charlotte, NC Metro",
            provider: { "@type": "LocalBusiness", name: SITE_NAME },
          }),
        }}
      />

      <div className="border-b border-gray-200 bg-white px-4 py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="font-bold text-brand-dark">{SITE_NAME}</span>
          <Link href="/buyers/login" className="text-sm font-semibold text-brand">
            Log in
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
          Exclusive Fencing, Deck &amp; Flooring Leads in Charlotte, NC
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Every lead sold to one contractor — you. Your first 2 leads are free.
        </p>
        <Link
          href="/buyers/signup"
          className="mt-8 inline-block rounded-lg bg-brand px-8 py-4 text-lg font-semibold text-white"
        >
          Get your first free lead
        </Link>
      </div>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 pb-16 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-gray-900">{f.title}</h2>
            <p className="mt-2 text-sm text-gray-600">{f.body}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 bg-white px-4 py-12">
        <h2 className="text-center text-xl font-bold text-gray-900">How it works</h2>
        <div className="mx-auto mt-8 grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.title} className="text-center">
              <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                {i + 1}
              </div>
              <h3 className="mt-3 font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 bg-gray-50 px-4 py-12 text-center">
        <h2 className="text-xl font-bold text-gray-900">Exclusive vs. shared leads</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">
          A shared lead is sold to 4–8 competing contractors at once — you're paying for a race,
          not a customer. An exclusive lead is sold to you alone, so you're not racing five other
          trucks to be the first call back.
        </p>
      </div>

      <div className="border-t border-gray-200 bg-white px-4 py-12">
        <h2 className="text-center text-xl font-bold text-gray-900">Questions contractors ask us</h2>
        <div className="mx-auto mt-8 max-w-2xl space-y-6">
          {FAQS.map((item) => (
            <div key={item.q}>
              <h3 className="font-semibold text-gray-900">{item.q}</h3>
              <p className="mt-1 text-sm text-gray-600">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 bg-gray-50 px-4 py-12 text-center">
        <p className="mx-auto max-w-xl text-gray-700">
          What's slowing your pipeline down right now — not enough leads, low close rate on
          shared/competing leads, or bad contact info you're chasing for nothing?
        </p>
        <p className="mx-auto mt-2 max-w-xl text-sm text-gray-500">
          Exclusive, license-verified leads fix all three. Try the first 2 free and see for
          yourself.
        </p>
        <Link
          href="/buyers/signup"
          className="mt-6 inline-block rounded-lg bg-brand px-8 py-4 text-lg font-semibold text-white"
        >
          Try your first lead free →
        </Link>
      </div>

      <Footer />
    </main>
  );
}
