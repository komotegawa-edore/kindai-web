"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";
import { amazonClickOptOutCookie, ga4Id } from "@/lib/analytics-config";

type Props = Pick<ComponentPropsWithoutRef<"a">, "children" | "className"> & {
  book: { id: string; title: string; university: string; amazonUrl: string; asin: string };
  placement: "list_cover" | "list_purchase" | "detail_hero" | "detail_cover" | "detail_footer";
};

export default function BookAmazonLink({ book, placement, ...props }: Props) {
  function track(event: MouseEvent<HTMLAnchorElement>) {
    if (!ga4Id || event.defaultPrevented) return;
    if (document.cookie.split(";").some((cookie) => cookie.trim() === `${amazonClickOptOutCookie}=1`)) return;
    const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
    analytics.gtag?.("event", "amazon_purchase_click", {
      book_id: `${book.id}-english`,
      book_title: book.title,
      university_id: book.id,
      university_name: book.university,
      asin: book.asin,
      page_path: window.location.pathname,
      placement,
      destination_url: book.amazonUrl,
    });
  }

  return <a {...props} href={book.amazonUrl} target="_blank" rel="noopener noreferrer"
    onClick={track} onAuxClick={(event) => { if (event.button === 1) track(event); }} />;
}
