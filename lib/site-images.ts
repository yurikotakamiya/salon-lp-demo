/**
 * サイト画像（public/images に配置）
 * 本番ではクライアント素材に差し替え
 */
export const siteImages = {
  hero: "/images/hero.jpg",
  about: "/images/about.jpg",
  /** 凛が選ばれる理由 — アジア人女性 */
  salon: "/images/salon-asian-woman.jpg",
  treatment: "/images/treatment.jpg",
  head: "/images/head.jpg",
  relax: "/images/relax.jpg",
  pricing: "/images/relax.jpg",
  concerns: {
    shoulder: "/images/concern-shoulder.jpg",
    fatigue: "/images/concern-fatigue.jpg",
    sleep: "/images/concern-sleep.jpg",
    postpartum: "/images/concern-postpartum.jpg",
  },
  testimonials: [
    "/images/avatar-1.jpg",
    "/images/avatar-2.jpg",
    "/images/avatar-3.jpg",
  ],
  cta: "/images/cta.jpg",
} as const;

/** 東京都庁（第一本庁舎）— デモ用マップ */
export const GOOGLE_MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.827853398546!2d139.689407!3d35.689606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188cdfc4bf4ab1%3A0x9a911003541e971b!2z5p2x5Lqs6YO95riL6LC35Yy66Zqb5bed5aSn5Z2m!5e0!3m2!1sja!2sjp!4v1710000000000!5m2!1sja!2sjp";

export const DEMO_ACCESS = {
  address: "〒163-8001 東京都新宿区西新宿2-8-1",
  place: "東京都庁 第一本庁舎（地図デモ）",
  access: "都営大江戸線「都庁前」駅 A4出口 徒歩1分",
};
