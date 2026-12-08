import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CatalogFrame, JsonLd, PurchaseLink } from "@/components/Catalog";
import { bookPath, publicBooks, publicUniversities, universityPath } from "@/lib/catalog";
import { catalogMetadata, siteUrl } from "@/lib/catalog-seo";

const books = publicBooks.filter((book) => !book.legacyPath);
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return books.map(({ id }) => ({ slug: id }));
}
export const dynamicParams = false;

async function getBook(params: Props["params"]) {
  const { slug } = await params;
  return books.find(({ id }) => id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const book = await getBook(params);
  return catalogMetadata(`${book.title}｜ドリレオ`, book.description, bookPath(book), book.cover);
}

export default async function BookPage({ params }: Props) {
  const book = await getBook(params);
  const university = publicUniversities.find(({ id }) => id === book.universityId) ?? notFound();
  return <CatalogFrame>
    <article className="mx-auto max-w-5xl space-y-8 px-5 py-10">
      <Breadcrumbs items={[{ label: "書籍一覧", path: "/books" }, { label: book.title, path: bookPath(book) }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Book", name: book.title,
        description: book.description, url: new URL(bookPath(book), siteUrl).href,
        inLanguage: "ja", image: book.cover && new URL(book.cover, siteUrl).href,
        sameAs: book.amazon?.url,
      }} />
      <header className="flex flex-wrap items-start gap-6 rounded-xl border border-slate-200 bg-white p-6">
        {book.cover && <Image src={book.cover} alt={`${book.title}の表紙`} width={176} height={245} className="h-auto w-32 rounded-sm shadow-sm" />}
        <div className="min-w-0 flex-1 space-y-4">
          <p><Link href={universityPath(university)} className="text-primary underline">{university.name}の英語入試対策</Link></p>
          <h1 className="text-2xl leading-snug font-black sm:text-4xl">{book.title}</h1>
          <p>{book.description}</p>
          {book.coverage && <p>対応範囲：{book.coverage}</p>}
          {book.priceJpy !== undefined && <p>販売価格：{book.priceJpy.toLocaleString("ja-JP")}円</p>}
          {book.problemCount && <p>収録問題数：{book.problemCount}</p>}
          {book.amazon ? <PurchaseLink book={book} placement="book_detail" />
            : <p className="text-sm text-slate-600">購入先のリンクは確認後に掲載します。</p>}
        </div>
      </header>
      <section className="space-y-3"><h2 className="text-2xl font-bold">対象となる受験生</h2><p>{book.audience}</p></section>
      <section className="space-y-3"><h2 className="text-2xl font-bold">教材の使い方</h2><p>{book.usage}</p></section>
      {book.samples?.length ? <section className="space-y-4">
        <h2 className="text-2xl font-bold">サンプルページ</h2>
        <div className="flex flex-wrap gap-4">{book.samples.map((sample) =>
          <a key={sample.src} href={sample.src}><Image src={sample.src} alt={sample.alt} width={250} height={353} className="h-auto max-w-full" /></a>,
        )}</div>
      </section> : null}
      {book.bonus && <Link href={book.bonus.url} className="text-primary underline">{book.bonus.label}</Link>}
    </article>
  </CatalogFrame>;
}
