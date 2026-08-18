import type { MetadataRoute } from "next";
import { TOWNS } from "@/lib/domain/towns";

const BASE_URL = "https://queencityquotes.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/fencing",
    "/decks-patios",
    "/flooring",
    "/for-contractors",
    "/buyers/signup",
    "/buyers/login",
    "/terms",
    "/privacy",
    "/guides/charlotte-fence-permits",
    "/guides/charlotte-deck-permits",
    "/guides/hoa-rules-fencing-decks",
  ].map(
    (path) => ({
      url: `${BASE_URL}${path}`,
      lastModified: new Date(),
    })
  );

  const townRoutes = TOWNS.map((t) => ({
    url: `${BASE_URL}/fencing/${t.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...townRoutes];
}
