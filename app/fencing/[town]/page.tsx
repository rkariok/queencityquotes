import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TradeLandingLayout } from "@/components/TradeLandingLayout";
import { getTradeWithBands } from "@/lib/supabase/public";
import { SITE_NAME } from "@/app/layout";
import { TOWNS } from "@/lib/domain/towns";

export function generateStaticParams() {
  return TOWNS.map((t) => ({ town: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ town: string }>;
}): Promise<Metadata> {
  const { town: townSlug } = await params;
  const town = TOWNS.find((t) => t.slug === townSlug);
  if (!town) return {};
  return {
    title: `Exclusive Fencing Leads & Quotes in ${town.name}, ${town.state}`,
    description: `Get a free, no-obligation fencing quote from a local ${town.name}, ${town.state} pro. One contractor, not five. ${town.blurb}`,
  };
}

export default async function FencingTownPage({
  params,
}: {
  params: Promise<{ town: string }>;
}) {
  const { town: townSlug } = await params;
  const town = TOWNS.find((t) => t.slug === townSlug);
  if (!town) notFound();

  const data = await getTradeWithBands("fencing");
  if (!data) return null;

  return (
    <TradeLandingLayout
      tradeSlug="fencing"
      heroHeadline={`Get a Free Fence Installation Quote — ${town.name}, ${town.state}`}
      heroSubhead="One local, licensed fencing pro — not five competing bids. Tell us about your project, get a quote from a real contractor matched to you."
      budgetBands={data.bands.map((b) => ({ label: b.band_label }))}
      town={town}
      townLinks={TOWNS.map((t) => ({ slug: t.slug, name: t.name }))}
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Fence Installation",
        areaServed: {
          "@type": "City",
          name: town.name,
          containedInPlace: { "@type": "AdministrativeArea", name: town.county },
        },
        provider: { "@type": "LocalBusiness", name: SITE_NAME },
      }}
    />
  );
}
