import type { Metadata } from "next";
import { TradeLandingLayout } from "@/components/TradeLandingLayout";
import { getTradeWithBands } from "@/lib/supabase/public";
import { SITE_NAME } from "@/app/layout";

export const metadata: Metadata = {
  title: "Exclusive Flooring Installation Leads in Charlotte, NC",
  description:
    "Get a free, no-obligation flooring quote from a local Charlotte-area pro — Fort Mill, Concord, Huntersville, Matthews, Waxhaw. One contractor, not five.",
};

export default async function FlooringPage() {
  const data = await getTradeWithBands("flooring");
  if (!data) return null;

  return (
    <TradeLandingLayout
      tradeSlug="flooring"
      heroHeadline="Get a Free Flooring Installation Quote — Charlotte, NC"
      heroSubhead="One local, licensed flooring pro — not five competing bids. Tell us about your project, get a quote from a real contractor matched to you."
      budgetBands={data.bands.map((b) => ({ label: b.band_label }))}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Flooring Installation",
        areaServed: "Charlotte, NC Metro",
        provider: { "@type": "LocalBusiness", name: SITE_NAME },
      }}
    />
  );
}
