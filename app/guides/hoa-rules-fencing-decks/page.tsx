import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { SITE_NAME } from "@/app/layout";

export const metadata: Metadata = {
  title: "HOA Rules for Fences & Decks in Charlotte-Area Communities",
  description:
    "What to check with your HOA before building a fence or deck in the Charlotte metro — architectural review, material restrictions, and how to avoid a costly redo.",
};

const LAST_UPDATED = "August 18, 2026";

export default function HoaRulesGuide() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-gray-700">
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "HOA Rules for Fences & Decks in Charlotte-Area Communities",
            author: { "@type": "Organization", name: SITE_NAME },
            datePublished: "2026-08-18",
          }),
        }}
      />

      <Link href="/" className="text-sm font-medium text-brand">
        ← Back to {SITE_NAME}
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-gray-900">
        HOA Rules for Fences &amp; Decks in Charlotte-Area Communities
      </h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>

      <div className="mt-8 space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900">Two separate sets of rules</h2>
          <p>
            City and county permit rules are only half the picture in most Charlotte-area
            neighborhoods. Your HOA's covenants are a separate, private agreement — the city
            doesn't enforce them, and meeting the city's zoning code doesn't mean your HOA will
            approve the same project. In practice, HOA rules are almost always the stricter
            layer, and they're the one most homeowners find out about after they've already
            picked a fence style or deck material.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">What HOAs commonly restrict</h2>
          <ul className="list-disc pl-6">
            <li>
              <strong>Fence material and style</strong> — many communities prohibit chain-link
              entirely, or restrict it to areas not visible from the street; some allow only
              specific styles (shadowbox, board-on-board) or require a particular stain color.
            </li>
            <li>
              <strong>Height caps below the city maximum</strong> — an HOA can set a 5-foot rear
              fence limit even where the city allows 8 feet.
            </li>
            <li>
              <strong>Deck materials and finish</strong> — composite decking colors, railing
              style, or a requirement that the deck's skirting match the house.
            </li>
            <li>
              <strong>Placement</strong> — some communities restrict fences to rear yards only, or
              prohibit fencing entirely in certain sections (common in golf-course or
              lake-adjacent communities where sightlines matter to the HOA).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            Get written approval before you sign a contract
          </h2>
          <p>
            Most HOAs require submitting plans to an Architectural Review Committee (ARC) — often
            a simple form with a sketch, material samples, and sometimes a survey — before work
            starts. Approval can take anywhere from a few days to a few weeks depending on the
            community and how often the committee meets. The costly mistake is signing a
            contractor and buying materials first: if the ARC comes back with changes, you're
            paying for a redo instead of a first draft. Ask your contractor for a simple written
            spec (material, color, height, a rough sketch) early specifically so you have
            something to submit for review before committing.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Keep your approval on file</h2>
          <p>
            Once approved, keep the HOA's written sign-off — some communities have re-inspected
            years later during a resale or a neighbor complaint, and an approval letter is the
            simplest way to show the work was done properly the first time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Related reading</h2>
          <ul className="list-disc pl-6">
            <li>
              <Link href="/guides/charlotte-fence-permits" className="text-brand">
                Do You Need a Fence Permit in Charlotte, NC?
              </Link>
            </li>
            <li>
              <Link href="/guides/charlotte-deck-permits" className="text-brand">
                Deck &amp; Patio Permit Requirements in the Charlotte Metro
              </Link>
            </li>
          </ul>
        </section>

        <section className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center">
          <p className="font-medium text-gray-900">
            Get matched with a local pro who can put together the spec sheet your HOA needs.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <Link
              href="/fencing"
              className="inline-block rounded-lg bg-brand px-6 py-3 font-semibold text-white"
            >
              Get a fencing quote →
            </Link>
            <Link
              href="/decks-patios"
              className="inline-block rounded-lg border border-brand px-6 py-3 font-semibold text-brand"
            >
              Get a deck/patio quote →
            </Link>
          </div>
        </section>
      </div>

      <div className="mt-16">
        <Footer />
      </div>
    </main>
  );
}
