import type { Metadata } from "next";
import { TradeLandingLayout } from "@/components/TradeLandingLayout";
import { getTradeWithBands } from "@/lib/supabase/public";
import { SITE_NAME } from "@/app/layout";
import { TOWNS } from "@/lib/domain/towns";

export const metadata: Metadata = {
  title: "Exclusive Fencing Leads & Quotes in Charlotte, NC",
  description:
    "Get a free, no-obligation fencing quote from a local Charlotte-area pro — Fort Mill, Concord, Huntersville, Matthews, Waxhaw. One contractor, not five.",
};

export default async function FencingPage() {
  const data = await getTradeWithBands("fencing");
  if (!data) return null;

  return (
    <TradeLandingLayout
      tradeSlug="fencing"
      heroHeadline="Get a Free Fence Installation Quote — Charlotte, NC"
      heroSubhead="One local, licensed fencing pro — not five competing bids. Tell us about your project, get a quote from a real contractor matched to you."
      budgetBands={data.bands.map((b) => ({ label: b.band_label }))}
      townLinks={TOWNS.map((t) => ({ slug: t.slug, name: t.name }))}
      relatedGuides={[
        { href: "/guides/charlotte-fence-permits", label: "Do you need a fence permit in Charlotte?" },
        { href: "/guides/hoa-rules-fencing-decks", label: "HOA rules for fences & decks" },
      ]}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Fence Installation",
        areaServed: "Charlotte, NC Metro",
        provider: { "@type": "LocalBusiness", name: SITE_NAME },
      }}
    />
  );
}
