import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { bookPath, booksFor, publicUniversities, universityPath, type Book } from "@/lib/catalog";
import { siteUrl } from "@/lib/catalog-seo";
import CatalogAmazonLink from "./CatalogAmazonLink";

export const purchaseClass = "inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2 font-bold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4";

export function CatalogFrame({ children }: { children: ReactNode }) {
  return <>
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-3">
        <Link href="/" className="inline-flex min-h-11 items-center text-xl font-black text-primary">ドリレオ</Link>
        <nav aria-label="メインメニュー" className="flex flex-wrap gap-x-4 text-sm font-semibold text-slate-700">
          <Link className="inline-flex min-h-11 items-center hover:underline" href="/universities">大学別対策</Link>
          <Link className="inline-flex min-h-11 items-center hover:underline" href="/books">書籍一覧</Link>
          <Link className="inline-flex min-h-11 items-center hover:underline" href="/kindai/quiz">無料診断</Link>
          <Link className="inline-flex min-h-11 items-center hover:underline" href="/blog">ブログ</Link>
        </nav>
      </div>
    </header>
    <main className="flex-1 bg-slate-50 text-slate-900">{children}</main>
    <footer className="bg-slate-900 px-5 py-9 text-sm text-slate-200">
      <div className="mx-auto max-w-6xl space-y-4">
        <p>ドリレオは独立した受験対策サービスです。</p>
        <nav aria-label="フッターメニュー" className="flex flex-wrap gap-5">
          <Link href="/terms">利用規約</Link><Link href="/privacy">プライバシーポリシー</Link><Link href="/tokuten">購入者特典</Link>
        </nav>
      </div>
    </footer>
  </>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

export function Breadcrumbs({ items }: { items: readonly { label: string; path: string }[] }) {
  const trail = [{ label: "ホーム", path: "/" }, ...items];
  return <>
    <nav aria-label="パンくずリスト" className="mb-7">
      <ol className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-slate-600">
        {trail.map((item, index) => <li key={item.path} className="flex gap-2">
          {index > 0 && <span aria-hidden="true">/</span>}
          {index === trail.length - 1 ? <span aria-current="page">{item.label}</span> : <Link className="underline" href={item.path}>{item.label}</Link>}
        </li>)}
      </ol>
    </nav>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: trail.map((item, index) => ({
        "@type": "ListItem", position: index + 1, name: item.label, item: new URL(item.path, siteUrl).href,
      })),
    }} />
  </>;
}

export function UniversityGrid() {
  return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {publicUniversities.map((university) => <li key={university.id}>
      <Link href={universityPath(university)} className="block h-full rounded-xl border border-slate-200 bg-white p-5 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4">
        <p className="mb-2 text-sm text-slate-600">{university.group} · {university.subject}</p>
        <p className="text-xl font-bold text-primary">{university.name}<span aria-hidden="true"> →</span></p>
        <p className="mt-2 text-sm text-slate-700">対策ガイド・教材 {booksFor(university).length}冊</p>
      </Link>
    </li>)}
  </ul>;
}

export function PurchaseLink({ book, placement }: { book: Book; placement: string }) {
  return <CatalogAmazonLink bookId={book.id} placement={placement} className={purchaseClass}>
    Amazonで見る<span className="sr-only">（{book.title}、新しいタブで開く）</span>
  </CatalogAmazonLink>;
}

export function BookGrid({ books, placement }: { books: readonly Book[]; placement: string }) {
  return <ul className="grid gap-4 md:grid-cols-2">
    {books.map((book) => {
      const university = publicUniversities.find((entry) => entry.id === book.universityId);
      if (!university) return null;
      return <li key={book.id} className="flex h-full flex-col items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 min-[380px]:flex-row">
        {book.cover && <Image src={book.cover} alt={`${book.title}の表紙`} width={104} height={146}
          className="h-auto w-24 shrink-0 rounded-sm shadow-sm" />}
        <div className="min-w-0 space-y-3">
          <p className="text-sm text-slate-600">{university.name}{book.problemCount && ` · ${book.problemCount}`}</p>
          <h3 className="text-lg font-bold"><Link className="text-primary hover:underline" href={bookPath(book)}>{book.title}</Link></h3>
          <p className="text-sm leading-relaxed">{book.description}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Link className="inline-flex min-h-11 items-center font-semibold text-primary underline" href={bookPath(book)}>教材の詳細<span className="sr-only">（{book.title}）</span></Link>
            <PurchaseLink book={book} placement={placement} />
          </div>
        </div>
      </li>;
    })}
  </ul>;
}
