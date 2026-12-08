import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { amazonClickOptOutCookie } from "@/lib/analytics-config";
import ClickPreferences from "./ClickPreferences";

export const metadata: Metadata = {
  title: "Amazonクリックの集計設定｜ドリレオ",
  robots: { index: false, follow: true },
};

export default async function AnalyticsPreferencesPage() {
  const cookieStore = await cookies();
  return <main className="mx-auto w-full max-w-xl px-6 py-12">
    <Link href="/" className="text-sm font-bold text-primary hover:underline">ドリレオに戻る</Link>
    <div className="mt-6 rounded-2xl border border-border bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">Amazonクリックの集計設定</h1>
      <p className="mt-4 text-sm leading-relaxed text-text-light">Amazonボタンを押したときに、このブラウザからクリックをGA4に送信するか設定できます。設定はブラウザごとに保存されます。</p>
      <ClickPreferences initialOptOut={cookieStore.get(amazonClickOptOutCookie)?.value === "1"} />
    </div>
  </main>;
}
