import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookGrid, Breadcrumbs, CatalogFrame, JsonLd } from "@/components/Catalog";
import { booksFor, publicUniversities, universityPath } from "@/lib/catalog";
import { catalogMetadata, siteUrl } from "@/lib/catalog-seo";
import { getBlogList } from "@/lib/microcms";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publicUniversities.map(({ id }) => ({ slug: id }));
}
export const dynamicParams = false;

async function getUniversity(params: Props["params"]) {
  const { slug } = await params;
  return publicUniversities.find(({ id }) => id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const university = await getUniversity(params);
  return catalogMetadata(`${university.name}の英語入試対策｜ドリレオ`,
    `${university.name}の${university.formats.join("・")}の英語対策。出題傾向、勉強法、対応する問題集を紹介します。`,
    universityPath(university));
}

export default async function UniversityPage({ params }: Props) {
  const university = await getUniversity(params);
  const books = booksFor(university);
  const samples = books.flatMap((book) => book.samples ?? []);
  const articles = university.blogCategoryId
    ? await getBlogList(3, 0, university.blogCategoryId).then((result) => result.contents).catch(() => [])
    : [];
  const related = new Map([...(university.relatedArticles ?? []), ...articles].map((article) => [article.slug, article]));

  return <CatalogFrame>
    <article className="mx-auto max-w-6xl space-y-9 px-5 py-10">
      <Breadcrumbs items={[{ label: "大学別対策", path: "/universities" }, { label: university.name, path: universityPath(university) }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage",
        name: `${university.name}の英語入試対策`, url: new URL(universityPath(university), siteUrl).href,
        description: university.analysis, about: { "@type": "CollegeOrUniversity", name: university.name },
      }} />
      <header className="space-y-3">
        <p className="text-sm text-slate-600">{university.group} · {university.region} · 対象科目 {university.subject}</p>
        <h1 className="text-3xl font-black sm:text-4xl">{university.name}の英語入試対策</h1>
      </header>
      <section className="max-w-3xl space-y-3">
        <h2 className="text-2xl font-bold">英語入試の特徴と勉強法</h2>
        <p>このガイドで扱う方式：{university.formats.join("、")}</p>
        <p className="leading-relaxed">{university.analysis}</p>
        <p className="leading-relaxed">{university.strategy}</p>
        <a href={university.source.url} className="text-primary underline">{university.source.label}</a>
      </section>
      <section className="space-y-4"><h2 className="text-2xl font-bold">対応教材</h2><BookGrid books={books} placement="university" /></section>
      {(samples.length > 0 || university.exercise || university.practice) && <section className="space-y-4">
        <h2 className="text-2xl font-bold">サンプルと無料演習</h2>
        {samples.length > 0 && <div className="flex flex-wrap gap-4">
          {samples.map((sample) => <a key={sample.src} href={sample.src} className="block text-primary underline">
            <Image src={sample.src} alt={sample.alt} width={250} height={353} className="h-auto max-w-full" />
            <span className="block">拡大する<span className="sr-only">（{sample.alt}）</span></span>
          </a>)}
        </div>}
        {university.practice && <div className="max-w-2xl space-y-3 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-bold">{university.practice.focus}の練習問題</h3>
          <p className="text-sm text-slate-600">ドリレオのWeb用オリジナル問題</p>
          <p>{university.practice.prompt}</p>
          <ol className="list-decimal space-y-1 pl-6">{university.practice.choices.map((choice) => <li key={choice}>{choice}</li>)}</ol>
          <details><summary className="cursor-pointer py-2 font-semibold text-primary">解答・解説を見る</summary><p>{university.practice.answer}</p></details>
        </div>}
        {university.exercise && <p><Link href={university.exercise.url} className="text-primary underline">{university.exercise.label}</Link></p>}
      </section>}
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">入試対策記事</h2>
        {related.size > 0 && <ul className="space-y-2">{[...related.values()].map((article) =>
          <li key={article.slug}><Link className="text-primary underline" href={`/blog/${article.slug}`}>{article.title}</Link></li>,
        )}</ul>}
        <Link className="text-primary underline" href="/blog">入試対策ブログへ</Link>
      </section>
    </article>
  </CatalogFrame>;
}
