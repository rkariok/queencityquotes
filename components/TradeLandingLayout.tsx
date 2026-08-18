import Link from "next/link";
import Image from "next/image";
import { LeadForm, type BudgetBandOption } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";
import { TRADES, type TradeSlug } from "@/lib/domain/trades";
import type { Town } from "@/lib/domain/towns";
import { SITE_NAME } from "@/app/layout";

const PILOT_TOWN_NAMES = ["Fort Mill", "Concord", "Huntersville", "Matthews", "Waxhaw"];

export function TradeLandingLayout({
  tradeSlug,
  heroHeadline,
  heroSubhead,
  budgetBands,
  jsonLd,
  town,
  townLinks,
  relatedGuides,
}: {
  tradeSlug: TradeSlug;
  heroHeadline: string;
  heroSubhead: string;
  budgetBands: BudgetBandOption[];
  jsonLd: Record<string, unknown>;
  /** Set when this IS a town-specific page — adds the town's local blurb/note
   * and pre-fills the form's ZIP. */
  town?: Town;
  /** Other town pages to internally link to (from the main trade page, or
   * cross-linking between town pages) — only passed for trades that have
   * town pages built (fencing, for now). */
  townLinks?: { slug: string; name: string }[];
  /** Optional links to /guides content relevant to this trade (permit
   * rules, HOA guidance) — genuine reader value plus internal linking. */
  relatedGuides?: { href: string; label: string }[];
}) {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="border-b border-gray-200 bg-white px-4 py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link href="/" className="font-bold text-brand-dark">
            {SITE_NAME}
          </Link>
          <a
            href="#lead-form"
            className="rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand"
          >
            Get a free quote
          </a>
        </div>
      </div>

      {/* Single hero image, full-width, above the fold but not competing with
          the form for space — per the research: one hero visual only (no
          slideshow/multiple competing images), `priority` so it's the LCP
          element, not below-the-fold content. */}
      <div className="relative h-48 w-full md:h-64">
        <Image
          src={TRADES[tradeSlug].heroImage.url}
          alt={TRADES[tradeSlug].heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-10 md:grid-cols-2 md:py-16">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            {heroHeadline}
          </h1>
          <p className="mt-4 text-lg text-gray-600">{heroSubhead}</p>
          {town && <p className="mt-3 text-gray-600">{town.blurb}</p>}
          {town && <p className="mt-3 text-sm text-gray-600">{town.fenceNote}</p>}
          <p className="mt-4 text-sm font-medium text-brand-dark">
            {PILOT_TOWN_NAMES.join(", ")} — pros available this week
          </p>
          <div className="mt-8 flex items-center gap-2 text-sm text-gray-500">
            <span>★★★★★</span>
            <span>Free, no-obligation quote</span>
          </div>
        </div>

        <div id="lead-form">
          <LeadForm tradeSlug={tradeSlug} budgetBands={budgetBands} defaultZip={town?.primaryZip} />
        </div>
      </div>

      {/* Persistent secondary CTA further down the page, per the UI/UX spec */}
      <div className="border-t border-gray-200 bg-white px-4 py-10 text-center">
        <p className="text-gray-600">
          Serving homeowners across the Charlotte, NC metro — {PILOT_TOWN_NAMES.join(", ")}.
        </p>
        <a href="#lead-form" className="mt-2 inline-block font-semibold text-brand">
          Get your free quote ↑
        </a>
      </div>

      {townLinks && townLinks.length > 0 && (
        <div className="border-t border-gray-200 bg-white px-4 py-8 text-center">
          <p className="text-sm font-medium text-gray-500">
            {town ? "Nearby areas we serve" : "Serving these areas"}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            {!town && (
              <Link
                href={`/${tradeSlug}`}
                className="rounded-full border border-gray-300 px-4 py-1.5 text-sm text-gray-700 hover:border-brand"
              >
                All areas
              </Link>
            )}
            {townLinks
              .filter((t) => t.slug !== town?.slug)
              .map((t) => (
                <Link
                  key={t.slug}
                  href={`/${tradeSlug}/${t.slug}`}
                  className="rounded-full border border-gray-300 px-4 py-1.5 text-sm text-gray-700 hover:border-brand"
                >
                  {t.name}
                </Link>
              ))}
          </div>
        </div>
      )}

      {relatedGuides && relatedGuides.length > 0 && (
        <div className="border-t border-gray-200 bg-white px-4 py-8 text-center">
          <p className="text-sm font-medium text-gray-500">Helpful reading</p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            {relatedGuides.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="rounded-full border border-gray-300 px-4 py-1.5 text-sm text-gray-700 hover:border-brand"
              >
                {g.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      <Footer />

      <div className="fixed inset-x-0 bottom-0 border-t border-gray-200 bg-white p-3 shadow-lg md:hidden">
        <a
          href="#lead-form"
          className="block w-full rounded-lg bg-brand py-3 text-center font-semibold text-white"
        >
          Get your free quote
        </a>
      </div>
    </main>
  );
}
