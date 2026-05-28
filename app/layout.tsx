import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  weight: ["300", "400", "500"],
  display: "swap",
});

const notoSerif = Noto_Serif_JP({
  subsets: ["latin"],
  variable: "--font-noto-serif-jp",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "凛 整体サロン | 完全予約制・女性専用のプライベート整体",
  description:
    "30代〜40代女性のための完全予約制整体サロン。肩こり・慢性的な疲れ・睡眠の浅さ・産後疲れに。女性スタッフが落ち着いた空間で、全身整体・ヘッドケア・リラックスコースをご提供。東京都渋谷区。LINE予約受付中。",
  keywords: [
    "整体",
    "完全予約制",
    "女性専用",
    "肩こり",
    "ヘッドケア",
    "リラックス",
    "渋谷",
    "産後ケア",
  ],
  openGraph: {
    title: "凛 整体サロン | 完全予約制・女性専用",
    description:
      "忙しい毎日に、ゆっくり呼吸できる時間を。完全予約制のプライベート整体サロン。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
