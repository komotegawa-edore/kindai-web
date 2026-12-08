import Image from "next/image";
import Link from "next/link";
import { BookGrid, CatalogFrame, purchaseClass, UniversityGrid } from "@/components/Catalog";
import { publicBooks } from "@/lib/catalog";
import { catalogMetadata } from "@/lib/catalog-seo";

const description = "近畿大学・龍谷大学・日本大学の英語入試対策。大学別の問題集と無料演習で、志望校の出題形式に慣れよう。";
export const metadata = catalogMetadata("大学別の英語入試対策・問題集｜ドリレオ", description, "/");

export default function Home() {
  return <CatalogFrame>
    <section className="bg-blue-50">
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 py-12 md:grid-cols-[1fr_auto] md:py-20">
        <div>
          <h1 className="max-w-2xl text-4xl leading-tight font-black tracking-tight sm:text-5xl">志望校に特化した、<br />入試対策を。</h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-700 sm:text-lg">大学ごとの出題傾向に合わせた問題集と無料演習で、志望校の英語入試に備えよう。</p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link href="/universities" className={purchaseClass}>志望校の対策を見る</Link>
            <Link href="/books" className="inline-flex min-h-11 items-center px-2 font-bold text-primary underline">書籍一覧を見る</Link>
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-4 md:max-w-xs md:justify-end">
          {publicBooks.filter((book) => book.cover).slice(0, 2).map((book) => book.cover &&
            <Image key={book.id} src={book.cover} alt={`${book.title}の表紙`} width={136} height={190}
              className="h-auto w-24 rounded-sm shadow-md sm:w-32" />,
          )}
        </div>
      </div>
    </section>
    <div className="mx-auto max-w-6xl space-y-12 px-5 py-12 md:py-16">
      <section className="space-y-5"><h2 className="text-2xl font-bold">大学別の英語対策</h2><UniversityGrid /></section>
      <section className="space-y-5"><h2 className="text-2xl font-bold">おすすめ教材</h2>
        <BookGrid books={publicBooks.slice(0, 4)} placement="home_featured" />
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">ドリレオの特徴</h2>
        <p className="max-w-3xl leading-relaxed text-slate-700">志望校の出題形式を意識した問題集で、過去問に加えて演習量を確保できます。各大学の対策ガイドから、受験する方式や強化したい分野に合った教材を探せます。</p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-bold">無料演習・Web模試</h2>
          <p>近大英語の無料診断で、文法・語彙・語法の苦手分野を確認できます。</p>
          <div className="flex flex-wrap gap-x-5">
            <Link href="/kindai/quiz" className="inline-flex min-h-11 items-center font-bold text-primary underline">近大英語の無料診断</Link>
            <Link href="/kindai/exam" className="inline-flex min-h-11 items-center font-bold text-primary underline">近大英語Web模試</Link>
          </div>
        </section>
        <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-bold">入試対策ブログ</h2>
          <p>英語の出題傾向、分野別の勉強法、過去問の取り組み方を紹介します。</p>
          <Link href="/blog" className="inline-flex min-h-11 items-center font-bold text-primary underline">入試対策記事を読む</Link>
        </section>
      </div>
    </div>
  </CatalogFrame>;
}
