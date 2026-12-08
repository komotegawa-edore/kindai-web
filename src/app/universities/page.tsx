import { Breadcrumbs, CatalogFrame, UniversityGrid } from "@/components/Catalog";
import { catalogMetadata } from "@/lib/catalog-seo";

export const metadata = catalogMetadata(
  "大学別 英語入試対策ガイド｜ドリレオ",
  "近畿大学・龍谷大学・日本大学の英語入試の特徴、入試方式、勉強法と対応教材を志望校別に確認できます。",
  "/universities",
);

export default function UniversitiesPage() {
  return <CatalogFrame><div className="mx-auto max-w-6xl space-y-6 px-5 py-10">
    <Breadcrumbs items={[{ label: "大学別対策", path: "/universities" }]} />
    <h1 className="text-3xl font-black sm:text-4xl">大学別の英語入試対策</h1>
    <p className="text-slate-700">志望校の出題傾向と勉強法を確認し、受験する方式に合った教材を探しましょう。</p>
    <UniversityGrid />
  </div></CatalogFrame>;
}
