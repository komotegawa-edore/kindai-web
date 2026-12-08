import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const candidate = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
const gaId = candidate && /^G-[A-Z0-9]+$/.test(candidate) ? candidate : undefined;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drilleo.edore-edu.com"),
  title: "ドリレオ — 大学別特化型 問題集 & 無料診断",
  description:
    "近畿大学・龍谷大学・日本大学の英語入試対策。大学別の問題集と無料の近大英語診断。",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    siteName: "ドリレオ",
    locale: "ja_JP",
    title: "ドリレオ — 大学別特化型 問題集 & 無料診断",
    description: "近畿大学・龍谷大学・日本大学の英語入試対策。大学別の問題集と無料の近大英語診断。",
    images: [{ url: "/ogp.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ドリレオ — 大学別特化型 問題集 & 無料診断",
    description: "近畿大学・龍谷大学・日本大学の英語入試対策。大学別の問題集と無料の近大英語診断。",
    images: ["/ogp.png"],
  },
  other: {
    "theme-color": "#2563EB",
    "application-name": "ドリレオ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col overflow-x-hidden">
        {children}
        {gaId && (
          <>
            <Script id="drilleo-ga4">
              {`window.dataLayer = window.dataLayer || [];
                window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
                window.gtag('js', new Date());
                window.gtag('config', '${gaId}');`}
            </Script>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
          </>
        )}
      </body>
    </html>
  );
}
