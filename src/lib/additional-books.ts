export const additionalBooks = [
  {
    id: "ryukoku",
    university: "龍谷大学",
    title: "龍大英語：龍谷大学の英語 入試対策問題集",
    description: "長文読解、会話の空所補充、整序英作文を形式別に練習できる、龍谷大学志望者向けのオリジナル問題集。",
    summary: "長文読解・会話・整序英作文を収録。70分の実戦演習3回付き。",
    features: [
      "大問I〜IVを各5セット、70分の実戦演習を3回収録（全280問）",
      "全問に解説付き。長文16題と会話文には和訳を収録",
    ],
    amazonUrl: "https://www.amazon.co.jp/dp/B0HQPFBMLX",
    samples: [
      { file: "contents", label: "目次" },
      { file: "questions", label: "長文 前半" },
      { file: "passage", label: "長文 後半" },
      { file: "questions-extra", label: "長文の設問（一部）" },
      { file: "solution", label: "解説・和訳（一部）" },
    ],
  },
  {
    id: "nihon",
    university: "日本大学",
    title: "日大英語：日本大学 N全学統一方式 英語入試対策問題集",
    description: "日本大学のN全学統一方式に向けて、文法・語法、語彙・熟語、読解、会話、語句整序を練習できるオリジナル問題集。",
    summary: "N全学統一方式に特化。60分の実戦演習3回付き。",
    features: [
      "形式別演習は各大問5セット。60分の実戦演習は第1期型2回・第2期型1回",
      "全360解答欄。全問に解説付きで、読解・会話などは全文和訳を収録",
    ],
    amazonUrl: "https://www.amazon.co.jp/dp/B0HQP7D9SP",
    samples: [
      { file: "contents", label: "目次" },
      { file: "questions", label: "文法・語法の問題" },
      { file: "solution", label: "文法・語法の解説" },
    ],
  },
] as const;
