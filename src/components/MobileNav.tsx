"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/#universities", label: "対応大学" },
  { href: "/books", label: "書籍一覧" },
  { href: "/kindai/quiz", label: "無料診断" },
  { href: "/blog", label: "ブログ" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="ml-auto"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-text hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary md:hidden"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        aria-controls={menuId}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
        {open ? "閉じる" : "メニュー"}
      </button>

      <nav
        id={menuId}
        aria-label="メインナビゲーション"
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full z-40 border-b border-border bg-white px-6 py-3 shadow-lg md:static md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
      >
        <ul className="flex flex-col gap-1 md:flex-row md:gap-2">
          {navItems.map(({ href, label }) => {
            const current = pathname === href;
            const inSection = current || pathname?.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium whitespace-nowrap transition hover:bg-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${inSection ? "bg-primary/10 text-primary" : "text-text-light"}`}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
