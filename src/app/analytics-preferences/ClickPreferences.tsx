"use client";

import { useState } from "react";
import { amazonClickOptOutCookie } from "@/lib/analytics-config";

export default function ClickPreferences({ initialOptOut }: { initialOptOut: boolean }) {
  const [optOut, setOptOut] = useState(initialOptOut);
  const [error, setError] = useState(false);

  function toggle() {
    const next = !optOut;
    const secure = location.protocol === "https:" ? "; Secure" : "";
    const maxAge = next ? 60 * 60 * 24 * 365 : 0;
    document.cookie = `${amazonClickOptOutCookie}=${next ? "1" : ""}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
    const saved = document.cookie.split(";").some((cookie) => cookie.trim() === `${amazonClickOptOutCookie}=1`);
    setOptOut(saved);
    setError(saved !== next);
  }

  return <>
    <p role="status" className="my-5 font-bold">現在の設定：{optOut ? "集計しない" : "集計する"}</p>
    <button type="button" onClick={toggle} className="rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-dark">
      {optOut ? "このブラウザのクリックを集計する" : "このブラウザのクリックを集計から外す"}
    </button>
    {error && <p role="alert" className="mt-4 text-sm text-error">設定を保存できませんでした。ブラウザのCookie設定を確認してください。</p>}
  </>;
}
