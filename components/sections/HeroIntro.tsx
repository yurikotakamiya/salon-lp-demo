import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { siteImages } from "@/lib/site-images";

const points = [
  "肩こり・首のこわばり",
  "慢性的な疲労感",
  "睡眠の浅さ・眠りの質",
  "産後の身体のケア",
];

export function HeroIntro() {
  return (
    <section className="relative z-10 -mt-6 sm:-mt-10">
      <Container wide>
        <div className="overflow-hidden rounded-sm bg-white shadow-card lg:grid lg:grid-cols-2">
            <ImagePlaceholder
              label="サロン内観"
              aspect="video"
              src={siteImages.about}
              className="rounded-none lg:min-h-full lg:aspect-auto lg:h-full"
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-1">
            <div className="border-b border-cream-200 p-8 sm:p-10 sm:border-r sm:border-b-0 lg:border-b lg:border-r-0">
              <p className="section-label">About</p>
              <h2 className="section-title">
                凛は、
                <br className="sm:hidden" />
                こんな方のための整体サロンです
              </h2>
              <p className="mt-5 text-[15px] leading-[2] text-ink-muted">
                表面的なマッサージではなく、姿勢・呼吸・生活習慣まで見据えた施術。
                落ち着いた空間で、じっくりお身体と向き合います。
              </p>
            </div>

            <div className="bg-cream-50 p-8 sm:p-10">
              <p className="mb-6 text-xs font-medium tracking-wideish text-accent">
                このようなお悩みに
              </p>
              <ul className="space-y-4">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <CheckIcon />
                    </span>
                    <span className="text-[14px] leading-relaxed text-ink-soft lg:text-[13px]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            </div>
        </div>
      </Container>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg className="h-3 w-3" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
    </svg>
  );
}
