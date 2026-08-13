import type { MetadataRoute } from "next";

const BASE_URL = "https://queencityquotes.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/buyers/dashboard"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
