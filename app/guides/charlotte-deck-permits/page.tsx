import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { SITE_NAME } from "@/app/layout";

export const metadata: Metadata = {
  title: "Deck & Patio Permit Requirements in the Charlotte Metro",
  description:
    "When a deck or covered patio needs a permit in Mecklenburg County, the 30-inch height rule, guardrail requirements, and setback limits — explained.",
};

const LAST_UPDATED = "August 18, 2026";

export default function CharlotteDeckPermitsGuide() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-gray-700">
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Deck & Patio Permit Requirements in the Charlotte Metro",
            author: { "@type": "Organization", name: SITE_NAME },
            datePublished: "2026-08-18",
          }),
        }}
      />

      <Link href="/decks-patios" className="text-sm font-medium text-brand">
        ← Back to decks & patios quotes
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-gray-900">
        Deck &amp; Patio Permit Requirements in the Charlotte Metro
      </h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>

      <div className="mt-8 space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900">Short answer</h2>
          <p>
            In Mecklenburg County, the rule of thumb is height above grade: a deck attached to
            your house, or one that sits <strong>more than about 30 inches above the surrounding
            ground</strong>, generally needs a building permit. A small, low, freestanding deck —
            under 200 square feet and no more than 30 inches off the ground — may be exempt, but
            confirm that specific exemption before you buy materials, since "freestanding" and
            "attached" are judged case by case.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Why the 30-inch line matters</h2>
          <p>
            That threshold isn't arbitrary — it's tied to when guardrails become a safety
            requirement. Once a deck surface is more than 30 inches above grade, it needs a
            guardrail, typically at least 36 inches high, with balusters spaced closely enough
            that a small child can't slip through. A permit reviewer checks for this as part of
            the same approval, so if your deck crosses that height, plan for both the permit and
            the railing spec upfront rather than as an afterthought.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Setbacks</h2>
          <p>
            A deck up to 6 feet above finished grade can generally project into a required
            setback, but not more than 25% of the setback depth. If your lot is tight or your
            house already sits close to a setback line, this is worth checking before you finalize
            a design — it can determine how far the deck can extend toward the property line.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Covered patios and roofed structures</h2>
          <p>
            A covered or roofed patio structure is treated differently from an open deck — adding
            a roof, especially one attached to the house, essentially always triggers a building
            permit regardless of height, since it's a structural addition. If electrical (outlets,
            fans, lighting) is part of the plan, that typically needs its own electrical permit and
            inspection as well.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Outside Mecklenburg County</h2>
          <p>
            These specifics apply to the City of Charlotte and Mecklenburg County. If you're in
            Concord (Cabarrus County) or Fort Mill (York County, SC), the general 30-inch /
            guardrail logic is common across most NC and SC jurisdictions since it traces back to
            the same residential building code family, but permit fees, application steps, and
            exact thresholds are set locally — check with that county's building department rather
            than assuming Mecklenburg's process applies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Where to check the current rules</h2>
          <ul className="list-disc pl-6">
            <li>
              <a
                href="https://charlottenc.gov/permitcenter"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand"
              >
                Charlotte-Mecklenburg Building Development Services
              </a>
            </li>
          </ul>
          <p className="mt-3 text-sm text-gray-500">
            General, educational information — not a substitute for confirming current
            requirements and fees for your specific lot with the county before construction.
          </p>
        </section>

        <section className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center">
          <p className="font-medium text-gray-900">
            Want a contractor who already handles the permit paperwork?
          </p>
          <Link
            href="/decks-patios"
            className="mt-3 inline-block rounded-lg bg-brand px-6 py-3 font-semibold text-white"
          >
            Get a free deck/patio quote →
          </Link>
        </section>
      </div>

      <div className="mt-16">
        <Footer />
      </div>
    </main>
  );
}
