"use client";

import type { ComponentPropsWithoutRef, MouseEvent } from "react";

type AmazonLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick" | "onAuxClick"> & {
  href: string;
  placement: string;
  bookId: string;
  bookTitle: string;
  universityId: string;
  universityName: string;
  asin: string;
};

export default function AmazonLink({
  placement, bookId, bookTitle, universityId, universityName, asin, href, ...props
}: AmazonLinkProps) {
  function track(event: MouseEvent<HTMLAnchorElement>) {
    if (!process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || event.defaultPrevented) return;
    const analytics = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    const parameters = {
      book_id: bookId,
      book_title: bookTitle,
      university_id: universityId,
      university_name: universityName,
      asin,
      page_path: window.location.pathname,
      placement,
      destination_url: href,
    };
    analytics.gtag?.("event", "amazon_purchase_click", parameters);
  }

  return <a {...props} href={href} target="_blank" rel="noopener noreferrer sponsored"
    onClick={track} onAuxClick={(event) => { if (event.button === 1) track(event); }} />;
}
