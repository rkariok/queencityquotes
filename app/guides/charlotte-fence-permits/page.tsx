import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { SITE_NAME } from "@/app/layout";

export const metadata: Metadata = {
  title: "Do You Need a Fence Permit in Charlotte, NC?",
  description:
    "Charlotte/Mecklenburg fence permit thresholds, height limits by zoning district, corner-lot sight-triangle rules, and where HOA rules add stricter limits.",
};

const LAST_UPDATED = "August 18, 2026";

export default function CharlotteFencePermitsGuide() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-gray-700">
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Do You Need a Fence Permit in Charlotte, NC?",
            author: { "@type": "Organization", name: SITE_NAME },
            datePublished: "2026-08-18",
          }),
        }}
      />

      <Link href="/fencing" className="text-sm font-medium text-brand">
        ← Back to fencing quotes
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-gray-900">
        Do You Need a Fence Permit in Charlotte, NC?
      </h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: {LAST_UPDATED}</p>

      <div className="mt-8 space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900">Short answer</h2>
          <p>
            Most residential fences in Charlotte don't need a city building permit — North
            Carolina's building code exempts fences up to about 7 feet tall from a formal
            building permit. But that's not the whole story: Charlotte's zoning code still sets
            height limits by yard and district, corner lots have sight-triangle rules, and if your
            fence runs along a public street you'll need a no-cost CDOT (Charlotte Department of
            Transportation) certificate. HOA rules, where they apply, are usually the strictest
            layer of all.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Height limits by zoning district</h2>
          <p>In Charlotte's N1, N2, and MHP zoning districts (most single-family neighborhoods):</p>
          <ul className="list-disc pl-6">
            <li>Front yard: up to 5 feet</li>
            <li>Side yard: up to 6 feet</li>
            <li>Rear yard: up to 8 feet</li>
          </ul>
          <p className="mt-3">
            In most other districts, fences in frontage areas can go up to 8 feet, but the portion
            above 3 feet must be at least 75% open (think picket or ornamental metal, not a solid
            privacy panel) — solid privacy fencing is generally limited to side/rear yards.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Corner lots and sight triangles</h2>
          <p>
            If your property is on a corner or next to a driveway, Charlotte requires a clear
            "sight triangle" so drivers can see oncoming traffic and pedestrians — typically a
            50-foot triangle at street intersections and a 10-by-10-foot triangle where a driveway
            meets the street. Solid fencing generally can't go inside that triangle, regardless of
            the height limits above.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Pools</h2>
          <p>
            If your fence is enclosing a pool, spa, or hot tub, it's treated separately — pool
            barriers go through zoning approval as part of the pool permitting process and follow
            the state's residential pool-barrier code (minimum height, self-closing/self-latching
            gates, no gaps a small child could climb through). Budget extra time for this step if
            fencing is part of a new pool install.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Your HOA may be stricter</h2>
          <p>
            Charlotte's public rules and your HOA's covenants are two separate, independent
            layers — the city does not enforce private HOA agreements, and meeting the city's
            rules doesn't mean your HOA will approve the same fence. It's common for Charlotte-area
            HOAs to cap heights below the city maximum, restrict materials (no chain-link visible
            from the street, for example), require a specific stain color, or mandate architectural
            review before you sign a contract. Get written HOA approval first — most communities
            have an architectural review form your contractor can help fill out.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">Where to check the current rules</h2>
          <p>
            Zoning and permitting for the City of Charlotte and Mecklenburg County run through the
            same online portal. Because thresholds and district maps change, verify your specific
            lot before starting:
          </p>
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
            This page is general, educational information, not a substitute for confirming current
            rules with the county or your HOA — regulations and zoning maps change. If your
            property is in Fort Mill (York County, SC), Concord (Cabarrus County), or another
            surrounding town, check with that county's permitting office instead; Mecklenburg's
            rules above don't apply outside county lines.
          </p>
        </section>

        <section className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center">
          <p className="font-medium text-gray-900">
            Working through permit questions and just want a contractor who already knows the
            local rules?
          </p>
          <Link
            href="/fencing"
            className="mt-3 inline-block rounded-lg bg-brand px-6 py-3 font-semibold text-white"
          >
            Get a free fencing quote →
          </Link>
        </section>
      </div>

      <div className="mt-16">
        <Footer />
      </div>
    </main>
  );
}
