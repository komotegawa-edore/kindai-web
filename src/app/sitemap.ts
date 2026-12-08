import type { MetadataRoute } from "next";
import { bookPath, publicBooks, publicUniversities, universityPath } from "@/lib/catalog";
import { siteUrl } from "@/lib/catalog-seo";
import { getBlogSlugsForSitemap } from "@/lib/microcms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteUrl;

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: new URL("/", baseUrl).href,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    ...["/universities", "/books", ...publicUniversities.map(universityPath), ...publicBooks.map(bookPath)]
      .map((path) => ({ url: new URL(path, baseUrl).href })),
    {
      url: `${baseUrl}/kindai/quiz`,
      lastModified: "2026-03-30",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: "2026-03-30",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: "2026-03-30",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: "2026-03-30",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/lp/kindai/spring`,
      lastModified: "2026-03-31",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  // microCMS からブログ記事を取得
  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const blogs = await getBlogSlugsForSitemap();
    blogPages = blogs.map((blog) => ({
      url: `${baseUrl}/blog/${blog.slug}`,
      lastModified: blog.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch {
    // microCMS 障害時もビルドを壊さない
  }

  return [...staticPages, ...blogPages];
}
