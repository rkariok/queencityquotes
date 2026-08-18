import type { Metadata } from "next";
import { TradeLandingLayout } from "@/components/TradeLandingLayout";
import { getTradeWithBands } from "@/lib/supabase/public";
import { SITE_NAME } from "@/app/layout";

export const metadata: Metadata = {
  title: "Exclusive Deck & Patio Builder Leads in Charlotte, NC",
  description:
    "Get a free, no-obligation deck or patio quote from a local Charlotte-area pro — Fort Mill, Concord, Huntersville, Matthews, Waxhaw. One contractor, not five.",
};

export default async function DecksPatiosPage() {
  const data = await getTradeWithBands("decks-patios");
  if (!data) return null;

  return (
    <TradeLandingLayout
      tradeSlug="decks-patios"
      heroHeadline="Get a Free Deck or Patio Quote — Charlotte, NC"
      heroSubhead="One local, licensed builder — not five competing bids. Tell us about your project, get a quote from a real contractor matched to you."
      budgetBands={data.bands.map((b) => ({ label: b.band_label }))}
      relatedGuides={[
        { href: "/guides/charlotte-deck-permits", label: "Deck & patio permit requirements" },
        { href: "/guides/hoa-rules-fencing-decks", label: "HOA rules for fences & decks" },
      ]}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Deck and Patio Construction",
        areaServed: "Charlotte, NC Metro",
        provider: { "@type": "LocalBusiness", name: SITE_NAME },
      }}
    />
  );
}
