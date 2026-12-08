import type { Metadata } from "next";

export const siteUrl = "https://drilleo.edore-edu.com";

export function catalogMetadata(title: string, description: string, path: string, image = "/ogp.png"): Metadata {
  const canonical = new URL(path, siteUrl).href;
  return {
    title, description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: "ドリレオ", locale: "ja_JP", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
