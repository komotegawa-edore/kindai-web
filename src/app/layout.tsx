import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { ga4Id } from "@/lib/analytics-config";
import "./globals.css";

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
    "大学別に特化した問題集と無料診断。近畿大学の英語入試から対応開始。",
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
    description: "大学別に特化した問題集と無料診断。近畿大学の英語入試から対応開始。",
    images: [{ url: "/ogp.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ドリレオ — 大学別特化型 問題集 & 無料診断",
    description: "大学別に特化した問題集と無料診断。近畿大学の英語入試から対応開始。",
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
        {ga4Id && (
          <>
            <Script id="drilleo-ga4">
              {`window.dataLayer = window.dataLayer || [];
                window.gtag = window.gtag || function() { window.dataLayer.push(arguments); };
                window.gtag('js', new Date());
                window.gtag('config', '${ga4Id}');`}
            </Script>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} />
          </>
        )}
      </body>
    </html>
  );
}
