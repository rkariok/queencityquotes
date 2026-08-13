/**
 * Static domain config mirroring the seeded DB rows (trades, budget_bands,
 * trade_pricing, served_areas). Kept in code so forms/qualification/routing
 * share one source of truth for slugs and band labels; the DB rows are the
 * source of truth for IDs and prices actually charged.
 */

export const TRADE_SLUGS = ["fencing", "decks-patios", "flooring"] as const;
export type TradeSlug = (typeof TRADE_SLUGS)[number];

export const TRADES: Record<
  TradeSlug,
  { name: string; minBudgetCents: number; priority: number; heroImage: { url: string; alt: string } }
> = {
  fencing: {
    name: "Fencing",
    minBudgetCents: 150_000,
    priority: 0,
    // Free-license Unsplash photo (images.unsplash.com, not plus.unsplash.com —
    // confirmed non-paid). Placeholder until real Charlotte-area project
    // photos exist — see the research/discussion this was chosen from and
    // SETUP.md for the swap-out plan.
    heroImage: {
      url: "https://images.unsplash.com/photo-1681853108586-f29b4ef5c0fb",
      alt: "A backyard with a wood privacy fence at golden hour",
    },
  },
  "decks-patios": {
    name: "Decks & Patios",
    minBudgetCents: 200_000,
    priority: 1,
    heroImage: {
      url: "https://images.unsplash.com/photo-1716904519810-349244919824",
      alt: "A modern wood deck with a dining table, surrounded by trees",
    },
  },
  flooring: {
    name: "Flooring",
    minBudgetCents: 80_000,
    priority: 2,
    heroImage: {
      url: "https://images.unsplash.com/photo-1585128792020-803d29415281",
      alt: "A bright living room with herringbone-pattern hardwood flooring",
    },
  },
};

/** Budget bands per trade, ordered low to high. min_value_cents is the numeric
 * floor used for all comparisons (fixes the audit-found text-comparison bug). */
export const BUDGET_BANDS: Record<
  TradeSlug,
  { label: string; minValueCents: number; priceCents: number }[]
> = {
  fencing: [
    { label: "Under $3,000", minValueCents: 0, priceCents: 3_500 },
    { label: "$3,000–$6,000", minValueCents: 300_000, priceCents: 5_500 },
    { label: "$6,000+", minValueCents: 600_000, priceCents: 9_000 },
  ],
  "decks-patios": [
    { label: "Under $5,000", minValueCents: 0, priceCents: 6_000 },
    { label: "$5,000–$10,000", minValueCents: 500_000, priceCents: 12_000 },
    { label: "$10,000+", minValueCents: 1_000_000, priceCents: 20_000 },
  ],
  flooring: [
    { label: "Under $2,000", minValueCents: 0, priceCents: 3_000 },
    { label: "$2,000–$5,000", minValueCents: 200_000, priceCents: 4_500 },
    { label: "$5,000+", minValueCents: 500_000, priceCents: 6_000 },
  ],
};

export const TIMELINE_OPTIONS = [
  { value: "asap", label: "ASAP" },
  { value: "1-3mo", label: "1–3 months" },
  { value: "3-6mo", label: "3–6 months" },
  { value: "just-researching", label: "Just researching" },
] as const;
export type TimelineValue = (typeof TIMELINE_OPTIONS)[number]["value"];

/** Pilot territory seed: Charlotte NC exurb ring. Operator should verify/expand
 * exact ZIP coverage once buyers are actually onboarded in specific towns —
 * this is a reasonable starting seed, not a surveyed final list. */
export const SERVED_AREAS_SEED: Record<TradeSlug, string[]> = {
  fencing: [
    "29708", "29715", "29707", // Fort Mill, SC
    "28025", "28027", "28075", // Concord, NC
    "28078", // Huntersville, NC
    "28105", "28104", // Matthews, NC
    "28173", // Waxhaw, NC
  ],
  "decks-patios": [
    "29708", "29715", "29707",
    "28025", "28027", "28075",
    "28078",
    "28105", "28104",
    "28173",
  ],
  flooring: [
    "29708", "29715", "29707",
    "28025", "28027", "28075",
    "28078",
    "28105", "28104",
    "28173",
  ],
};
