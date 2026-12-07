import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Concept demo: keep every page out of search engines.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
