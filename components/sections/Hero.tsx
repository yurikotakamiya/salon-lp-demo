import Image from "next/image";
import { LineButton } from "@/components/ui/LineButton";
import { siteImages } from "@/lib/site-images";

const badges = [
  "完全予約制",
  "女性専用",
  "女性スタッフ",
  "渋谷区",
];

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={siteImages.hero}
          alt="落ち着いた施術空間"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/40 to-ink/10 sm:from-ink/85 sm:via-ink/50" />
      </div>

      <div className="relative flex min-h-[100dvh] flex-col justify-between px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32 lg:px-12">
        <div className="mx-auto w-full max-w-6xl">
          {/* 店名 — ファーストビューで最も目立つ要素 */}
          <div className="animate-fade-up opacity-0 [animation-fill-mode:forwards]">
            <p className="text-[11px] font-medium tracking-widest text-white/80 sm:text-xs">
              SHIBUYA · 完全予約制 · 女性専用
            </p>
            <div className="mt-4">
              <p className="font-sans text-sm font-medium tracking-[0.2em] text-white/90 sm:text-base [text-shadow:0_1px_12px_rgba(0,0,0,0.4)]">
                整体サロン
              </p>
              <p
                className="mt-1 font-serif text-[3.5rem] font-medium leading-none tracking-wide text-white sm:text-[5rem] lg:text-[5.5rem] [text-shadow:0_2px_24px_rgba(0,0,0,0.45)]"
                aria-label="整体サロン 凛"
              >
                凛
              </p>
              <p className="mt-3 font-sans text-xs tracking-[0.35em] text-white/75 sm:text-sm">
                RIN SEITAI SALON
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-6xl">
          <div className="max-w-xl animate-fade-up opacity-0 [animation-delay:0.15s] [animation-fill-mode:forwards]">
            <h2 className="text-balance font-serif text-2xl font-medium leading-snug text-white sm:text-3xl lg:text-[2rem] [text-shadow:0_1px_16px_rgba(0,0,0,0.35)]">
              身体の重さを、
              <br />
              やさしくほどく。
            </h2>

            <p className="mt-5 max-w-md text-[14px] leading-[2] text-white/90 sm:text-[15px] [text-shadow:0_1px_8px_rgba(0,0,0,0.3)]">
              30代〜40代の女性のためのプライベート整体。
              肩こり・慢性的な疲れ・眠りの浅さに、一人ひとりに合わせた施術で向き合います。
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {badges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-sm border border-white/30 bg-ink/30 px-3 py-1.5 text-[11px] tracking-wide text-white backdrop-blur-md"
                >
                  {badge}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <LineButton size="lg" variant="line" />
              <a
                href="#concerns"
                className="inline-flex min-h-[52px] items-center justify-center border border-white/40 bg-white/10 px-8 text-sm tracking-wide text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:min-w-[200px] sm:w-auto"
              >
                施術について見る
              </a>
            </div>

            <p className="mt-4 text-[11px] text-white/60">
              ※ ご予約はLINEから24時間受付
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-[10px] tracking-widest text-white/50">SCROLL</span>
        <span className="block h-8 w-px animate-pulse bg-white/40" />
      </div>
    </section>
  );
}
