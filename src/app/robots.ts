import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/catalog-seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/kindai/exam/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
