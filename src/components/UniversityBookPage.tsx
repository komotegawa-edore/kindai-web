import BookAmazonLink from "@/components/BookAmazonLink";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { additionalBooks } from "@/lib/additional-books";
import MobileNav from "./MobileNav";

type Book = (typeof additionalBooks)[number];
const siteUrl = "https://drilleo.edore-edu.com";
const headingClass = "text-3xl md:text-4xl font-bold text-center mb-10 text-primary";
const purchaseClass = "bg-primary text-white font-bold px-8 py-3.5 rounded-lg hover:bg-primary-light transition text-center shadow-lg shadow-primary/25";

function imagePath(book: Book, file: string) {
  return `/images/book-preview/${book.id}-${file}.webp`;
}

export function universityBookMetadata(book: Book): Metadata {
  const title = `${book.title}｜ドリレオ`;
  const url = `${siteUrl}/${book.id}`;
  return {
    title,
    description: book.description,
    alternates: { canonical: url },
    openGraph: { title, description: book.description, url, images: [imagePath(book, "cover")] },
  };
}

export default function UniversityBookPage({ book }: { book: Book }) {
  const url = `${siteUrl}/${book.id}`;
  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "Book",
      name: book.title, description: book.description, url,
      image: siteUrl + imagePath(book, "cover"),
      author: { "@type": "Organization", name: "Edore" },
      bookFormat: "https://schema.org/Paperback", inLanguage: "ja", sameAs: book.amazonUrl,
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ドリレオ", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "書籍一覧", item: siteUrl + "/books" },
        { "@type": "ListItem", position: 3, name: book.title, item: url },
      ],
    },
  ];
  const faq = [
    { question: "この書籍はどんな人におすすめですか？", answer: book.audience },
    { question: "問題は過去問ですか？", answer: "ドリレオが制作したオリジナル問題です。受験年度の問題形式は、大学の公式資料や過去問で確認してください。" },
    { question: "書籍はどこで購入できますか？", answer: "Amazonでペーパーバック版を販売しています。" },
  ];
  const features = [
    { icon: "/images/icon-target.png", title: `${book.university}の英語に特化`, description: book.description },
    { icon: "/images/icon-checklist.png", title: "大問別演習と実戦演習", description: book.features[0] },
    { icon: "/images/icon-explanation.png", title: "全問に解説付き", description: book.features[1] },
  ];

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 512 512" className="shrink-0">
            <rect width="512" height="512" rx="96" fill="#2563EB" />
            <circle cx="256" cy="256" r="180" fill="white" opacity="0.2" />
            <circle cx="256" cy="256" r="140" fill="#2563EB" />
            <circle cx="256" cy="256" r="110" fill="white" opacity="0.3" />
            <circle cx="256" cy="256" r="80" fill="#F97316" />
            <circle cx="256" cy="256" r="36" fill="white" />
          </svg>
          <span className="font-bold text-primary-dark text-lg">ドリレオ</span>
        </Link>
        <MobileNav />
      </div>
    </header>
    <main className="flex-1">
      <section className="bg-gradient-to-br from-white via-white to-primary/5 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-20">
          <nav aria-label="パンくずリスト" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-text-light">
            <Link href="/" className="hover:underline">ホーム</Link><span aria-hidden="true">/</span>
            <Link href="/books" className="hover:underline">書籍一覧</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{book.shortTitle}</span>
          </nav>
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="md:w-1/2 text-center md:text-left">
              <p className="inline-block bg-accent/10 text-accent text-xs font-bold px-3 py-1.5 rounded-full mb-4">{book.exam}</p>
              <h1 className="font-bold mb-5 leading-tight text-text">
                <span className="block text-4xl md:text-5xl lg:text-6xl text-primary">{book.shortTitle}</span>
                <span className="mt-2 block text-2xl md:text-3xl lg:text-4xl">{book.subtitle}</span>
              </h1>
              <p className="text-base md:text-lg text-text-light mb-8">{book.description}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <BookAmazonLink book={book} placement="detail_hero" className={purchaseClass}>Amazonで購入</BookAmazonLink>
                <a href="#preview" className="border-2 border-accent text-accent font-bold px-8 py-3.5 rounded-lg hover:bg-accent/5 transition text-center">試し読みを見る</a>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center relative">
              <div aria-hidden="true" className="absolute w-64 h-64 md:w-80 md:h-80 bg-primary/5 rounded-full -top-6 -right-6" />
              <div aria-hidden="true" className="absolute w-40 h-40 bg-accent/5 rounded-full bottom-0 -left-6" />
              <div className="relative flex items-end">
                <Image src={imagePath(book, "questions")} alt="" aria-hidden="true" width={400} height={572}
                  className="hidden lg:block w-36 h-auto -mr-16 mb-6 -rotate-6 rounded shadow-lg border border-border/50" />
                <BookAmazonLink book={book} placement="detail_cover" className="relative z-10 hover:scale-105 transition-transform">
                  <Image src={imagePath(book, "cover")} alt={`${book.shortTitle}の表紙（Amazonの商品ページ）`} width={400} height={572}
                    sizes="(min-width: 1024px) 288px, (min-width: 768px) 256px, 208px"
                    className="w-52 md:w-64 lg:w-72 h-auto rounded-lg shadow-2xl" preload />
                </BookAmazonLink>
                <Image src={imagePath(book, "solution")} alt="" aria-hidden="true" width={400} height={572}
                  className="hidden lg:block w-32 h-auto -ml-12 mb-10 rotate-4 rounded shadow-lg border border-border/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <dl className="bg-primary text-white py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 grid grid-cols-3 gap-2 sm:gap-6 text-center">
          {book.metrics.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-xs sm:text-sm text-white/90 mt-1">{label}</dt>
              <dd className="text-2xl sm:text-3xl md:text-4xl font-bold">{value}</dd>
            </div>
          ))}
        </div>
      </dl>

      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className={headingClass}>書籍の特徴</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map(({ icon, title, description }) => (
              <div className="bg-white rounded-2xl border border-border shadow-sm p-6 text-center" key={title}>
                <Image src={icon} alt="" width={56} height={56} className="mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2 text-primary">{title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="preview" className="scroll-mt-16 bg-bg-gray py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className={headingClass}>試し読み</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {book.samples.map(({ file, label }) => (
              <a key={file} href={imagePath(book, file)} target="_blank" rel="noopener noreferrer" className="group block text-center text-sm text-primary underline underline-offset-2">
                <Image src={imagePath(book, file)} alt="" width={400} height={572}
                  sizes="(min-width: 1024px) 232px, (min-width: 768px) 23vw, 45vw"
                  className="w-full h-auto mb-3 bg-white rounded-lg shadow-sm border border-border group-hover:shadow-md transition" />
                {label}<span className="sr-only">を拡大（新しいタブで開く）</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className={headingClass}>本書の大問構成</h2>
          <table className="w-full table-fixed text-left text-sm sm:text-base rounded-xl bg-white shadow-sm">
            <thead className="border-b border-border bg-primary/5">
              <tr><th scope="col" className="w-1/5 px-2 py-3 sm:px-4">大問</th><th scope="col" className="px-2 py-3 sm:px-4">形式</th><th scope="col" className="w-1/3 px-2 py-3 sm:px-4">収録数</th></tr>
            </thead>
            <tbody>
              {book.formats.map(({ section, name, volume }) => (
                <tr key={section} className="border-b border-border last:border-b-0">
                  <th scope="row" className="px-2 py-3 sm:px-4">{section}</th>
                  <td className="px-2 py-3 sm:px-4">{name}</td><td className="px-2 py-3 sm:px-4">{volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-bg-gray py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <Image src="/images/illust/reason-check.png" alt="" width={120} height={120} className="w-20 h-auto mx-auto mb-5" />
          <h2 className={headingClass}>英語入試の傾向と対策</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {book.strategies.map(({ title, description }) => (
              <article key={title} className="bg-white rounded-xl border border-border shadow-sm p-6">
                <h3 className="text-lg font-bold mb-3 text-text">{title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
          <ul className="mt-6 space-y-2 text-sm">
            {book.sources.map(({ label, url: sourceUrl }) => (
              <li key={sourceUrl}><a href={sourceUrl} className="text-primary underline underline-offset-2">{label}</a></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary text-white py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">書籍を購入する</h2>
          <p className="text-white/90 mb-8">Amazonでペーパーバック版を販売しています。</p>
          <BookAmazonLink book={book} placement="detail_footer"
            className="inline-block bg-white text-primary font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition">Amazonで購入する</BookAmazonLink>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 space-y-4">
          <Image src="/images/illust/faq-thinking.png" alt="" width={120} height={120} className="w-20 h-auto mx-auto mb-5" />
          <h2 className={headingClass}>よくある質問</h2>
          {faq.map(({ question, answer }) => (
            <details key={question} className="bg-white rounded-xl border border-border shadow-sm">
              <summary className="px-6 py-4 cursor-pointer font-bold text-text">{question}</summary>
              <p className="px-6 pb-4 text-text-light text-sm leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
    <footer className="bg-primary-dark text-white/60 py-8">
      <div className="max-w-5xl mx-auto px-6 text-center text-sm">
        <div className="flex justify-center gap-6 mb-4">
          <Link href="/terms" className="hover:text-white transition">利用規約</Link>
          <Link href="/privacy" className="hover:text-white transition">プライバシーポリシー</Link>
        </div>
        <p className="mb-2">製作者：<a href="https://kazuyoshi.omotegawa.com/" className="underline underline-offset-2 hover:text-white transition">表川知由</a></p>
        <p>&copy; 2026 ドリレオ (Drilleo). All rights reserved.</p>
      </div>
    </footer>
  </>;
}
