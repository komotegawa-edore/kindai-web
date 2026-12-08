export type University = {
  id: string;
  name: string;
  shortName: string;
  group: string;
  region: string;
  subject: string;
  formats: readonly string[];
  analysis: string;
  strategy: string;
  source: { label: string; url: string };
  exercise?: { label: string; url: string };
  blogCategoryId?: string;
  relatedArticles?: readonly { slug: string; title: string }[];
  practice?: { focus: string; prompt: string; choices: readonly string[]; answer: string };
  published: boolean;
};

export type Book = {
  id: string;
  universityId: string;
  title: string;
  description: string;
  audience: string;
  usage: string;
  coverage?: string;
  problemCount?: string;
  priceJpy?: number;
  legacyPath?: string;
  cover?: string;
  samples?: readonly { src: string; alt: string }[];
  bonus?: { label: string; url: string };
  amazon?: { asin: string; url: string };
  published: boolean;
};

const universities: readonly University[] = [
  {
    id: "kindai", name: "近畿大学", shortName: "近大", group: "産近甲龍", region: "近畿", subject: "英語",
    formats: ["一般入試", "全学部統一試験"],
    analysis: "長文読解に加え、文法・語法、同意文、語彙、整序英作文を対策しておきましょう。",
    strategy: "まず文法・語彙の失点を確認し、長文では各設問の答えの根拠を本文から探す練習をしましょう。",
    source: { label: "ドリレオの近大英語対策資料", url: "/kindai" },
    exercise: { label: "近大英語の無料診断", url: "/kindai/quiz" },
    relatedArticles: [{ slug: "kindai-english-time-strategy", title: "近大英語の配点と時間配分の戦略" }],
    published: true,
  },
  {
    id: "ryukoku", name: "龍谷大学", shortName: "龍大", group: "産近甲龍", region: "近畿", subject: "英語",
    formats: ["公募推薦入試（総合評価型）", "一般選抜（前期・中期・後期）"],
    analysis: "2026年度の大学公表資料では、長文読解や、与えられた単語で英文を完成させる整序英作文などが紹介されています。",
    strategy: "読解では指示語が指す内容や段落の要点を確認しましょう。整序は主語と動詞を見つけ、選んだ語順の根拠を説明できるまで復習しましょう。",
    practice: {
      focus: "整序英作文",
      prompt: "「その知らせを聞いて彼女は安心した」になるように並べ替えましょう。her / feel / the news / relieved / made",
      choices: ["The news made her feel relieved.", "The news made feel her relieved."],
      answer: "The news made her feel relieved. make の後に目的語 her、その後に動詞の原形 feel が続きます。",
    },
    source: { label: "龍谷大学 2026年度 出題傾向と対策", url: "https://www.ryukoku.ac.jp/admission/nyushi/exam_past/2026/pdf/koubo1/intention.pdf" },
    published: true,
  },
  {
    id: "nihon", name: "日本大学", shortName: "日大", group: "日東駒専", region: "関東", subject: "英語",
    formats: ["N全学統一方式"],
    analysis: "2026年度のN全学統一方式第1期では、文法・語彙・熟語に加え、中文・長文読解や会話文が出題されました。",
    strategy: "文法や熟語は短文の空所補充で確認し、読解は答えの根拠を本文で示す練習をしましょう。受験する期の公式資料も確認してください。",
    practice: {
      focus: "熟語",
      prompt: "The outdoor event was called (　) because of heavy rain.「大雨で屋外イベントは中止になった」",
      choices: ["off", "in", "on"],
      answer: "off。call off は「中止する」を意味します。",
    },
    source: { label: "日本大学 2026年度 N全学統一方式第1期 出題意図", url: "https://www.nihon-u.ac.jp/assets/2026040681936953.pdf" },
    published: true,
  },
];

const books: readonly Book[] = [
  {
    id: "kindai-reading", universityId: "kindai", title: "近大英語 長文読解ドリル",
    description: "近畿大学の大問VIIの形式に沿ったオリジナル長文。全問解説・全文和訳付き。",
    audience: "近大英語の長文読解を本番形式で練習したい方。",
    usage: "時間を計って解き、本文で正答の根拠を確認してから和訳と解説を読みましょう。",
    coverage: "一般入試・全学部統一試験の大問VII",
    problemCount: "25回 × 7問",
    legacyPath: "/kindai",
    cover: "/images/book-preview/cover-front.png",
    samples: [{ src: "/images/book-preview/round1-009.png", alt: "長文読解ドリル 第1回の問題ページ" }, { src: "/images/book-preview/round1-010.png", alt: "長文読解ドリル 第1回の続き" }],
    bonus: { label: "長文読解ドリルの購入者特典", url: "/tokuten" },
    amazon: { asin: "B0GVMW86MN", url: "https://www.amazon.co.jp/dp/B0GVMW86MN?&linkCode=ll2&tag=frontriver0b-22&linkId=f7bb7943e3d7a61495f83e9f2e956915&ref_=as_li_ss_tl" },
    published: true,
  },
  {
    id: "kindai-grammar", universityId: "kindai", title: "近大英語 文法・語法ドリル",
    description: "文法・語法、同意文、語彙、整序英作文をまとめて演習。全問解説付き。",
    audience: "近大英語の大問III〜VIを集中的に練習したい方。",
    usage: "1回分を通して解き、間違えた問題は解説を読んでから翌日以降に解き直しましょう。",
    coverage: "一般入試・全学部統一試験の大問III〜VI",
    problemCount: "20回 × 21問",
    legacyPath: "/kindai-bunpou",
    cover: "/images/book-preview/cover-bunpou.jpg",
    amazon: { asin: "B0GVRG65V3", url: "https://www.amazon.co.jp/dp/B0GVRG65V3?&linkCode=ll2&tag=frontriver0b-22&linkId=2459913aee4afeea5353a161603a4afd&ref_=as_li_ss_tl" },
    published: true,
  },
  {
    id: "ryukoku-english", universityId: "ryukoku", title: "龍大英語：龍谷大学の英語 入試対策問題集",
    description: "龍谷大学を志望する受験生向けの英語入試対策問題集。",
    audience: "龍谷大学の英語入試に向けて演習量を増やしたい方。",
    usage: "受験予定の方式の過去問で苦手分野を把握し、問題演習と解き直しを組み合わせましょう。",
    published: true,
  },
  {
    id: "nihon-english", universityId: "nihon", title: "日大英語：日本大学 N全学統一方式 英語入試対策問題集",
    description: "日本大学 N全学統一方式を受験する方向けの英語入試対策問題集。",
    audience: "N全学統一方式の英語に取り組む方。",
    usage: "公式の過去問で形式を確認し、演習後は失点した分野を復習して解き直しましょう。",
    coverage: "N全学統一方式",
    published: true,
  },
];

export const publicUniversities = universities.filter((university) => university.published);
export const publicBooks = books.filter((book) =>
  book.published && publicUniversities.some((university) => university.id === book.universityId),
);
export const universityPath = (university: University) => `/universities/${university.id}`;
export const bookPath = (book: Book) => book.legacyPath ?? `/books/${book.id}`;
export const booksFor = (university: University) => publicBooks.filter((book) => book.universityId === university.id);
