import { Container } from "@/components/ui/Container";
import { GoogleMap } from "@/components/ui/GoogleMap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DEMO_ACCESS } from "@/lib/site-images";

const info = [
  { label: "営業時間", value: "10:00 — 20:00（最終受付 18:30）" },
  { label: "定休日", value: "火曜日 · 不定休あり" },
  { label: "住所", value: `${DEMO_ACCESS.address}\n${DEMO_ACCESS.place}` },
  { label: "アクセス", value: DEMO_ACCESS.access },
];

export function StoreInfo() {
  return (
    <section id="access" className="section-pad bg-cream-100">
      <Container wide>
        <SectionHeading
          label="Access"
          title="店舗情報"
          description="※ 地図・住所はデモ表示です。本番では実店舗の情報に差し替えてください。"
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <dl className="space-y-0">
            {info.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-[5rem_1fr] gap-4 border-b border-cream-200 py-5 sm:grid-cols-[6rem_1fr] sm:py-6"
              >
                <dt className="text-xs font-medium tracking-wideish text-accent">
                  {item.label}
                </dt>
                <dd className="whitespace-pre-line text-[15px] leading-relaxed text-ink-soft">
                  {item.value}
                </dd>
              </div>
            ))}
            <p className="pt-4 text-xs leading-relaxed text-ink-faint">
              <a
                href="https://maps.google.com/?q=東京都庁"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-accent/40 underline-offset-2 transition-colors hover:text-accent"
              >
                Google マップで大きな地図を見る
              </a>
            </p>
          </dl>

          <GoogleMap />
        </div>
      </Container>
    </section>
  );
}
