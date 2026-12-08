import { BookGrid, Breadcrumbs, CatalogFrame, JsonLd } from "@/components/Catalog";
import { bookPath, booksFor, publicBooks, publicUniversities, universityPath } from "@/lib/catalog";
import { catalogMetadata, siteUrl } from "@/lib/catalog-seo";
import Link from "next/link";

export const metadata = catalogMetadata(
  "大学別の英語入試対策 問題集一覧｜ドリレオ",
  "近畿大学・龍谷大学・日本大学の英語入試対策問題集。志望校別に収録内容や教材の使い方を確認できます。",
  "/books",
);

export default function BooksPage() {
  return <CatalogFrame>
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Breadcrumbs items={[{ label: "書籍一覧", path: "/books" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement:
        publicBooks.map((book, index) => ({ "@type": "ListItem", position: index + 1, name: book.title, url: new URL(bookPath(book), siteUrl).href })),
      }} />
      <h1 className="text-3xl font-black sm:text-4xl">大学別の問題集</h1>
      <p className="mt-4 text-slate-700">志望校を選び、教材の収録内容と使い方を確認できます。</p>
      {publicUniversities.map((university) => <section key={university.id} className="mt-9 space-y-4">
        <h2 className="text-2xl font-bold"><Link className="hover:underline" href={universityPath(university)}>{university.name}の教材</Link></h2>
        <BookGrid books={booksFor(university)} placement="books_index" />
      </section>)}
    </div>
  </CatalogFrame>;
}
