import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { LineButton } from "@/components/ui/LineButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/lib/site-images";

const plans = [
  {
    name: "全身整体",
    duration: "60分",
    price: "8,800",
    note: "初回限定 7,700円",
    featured: false,
  },
  {
    name: "ヘッドケア",
    duration: "45分",
    price: "6,600",
    note: null,
    featured: false,
  },
  {
    name: "リラックスコース",
    duration: "90分",
    price: "13,200",
    note: "全身整体 + ヘッドケア",
    featured: true,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-pad bg-cream-100">
      <Container wide>
        <SectionHeading
          label="Price"
          title="料金"
          description="表示価格はすべて税込です。お支払いは現金・各種クレジットカード・QR決済に対応しています。"
        />

        <div className="mb-10 overflow-hidden rounded-sm shadow-soft">
          <ImagePlaceholder
            label="リラックス空間"
            aspect="wide"
            src={siteImages.pricing}
          />
        </div>

        <ul className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <li
              key={plan.name}
              className={`relative flex flex-col overflow-hidden rounded-sm border bg-white p-7 transition-shadow duration-300 hover:shadow-soft sm:p-8 ${
                plan.featured
                  ? "border-accent/30 shadow-soft lg:-mt-2 lg:mb-2"
                  : "border-cream-200"
              }`}
            >
              {plan.featured && (
                <span className="absolute right-0 top-0 bg-accent px-4 py-1.5 text-[10px] font-medium tracking-wide text-white">
                  人気
                </span>
              )}
              <h3 className="font-serif text-xl text-ink">{plan.name}</h3>
              <p className="mt-1 text-xs tracking-wide text-ink-faint">
                {plan.duration}
              </p>
              {plan.note && (
                <p className="mt-3 text-sm text-accent">{plan.note}</p>
              )}
              <p className="mt-auto pt-6 font-serif text-3xl text-ink">
                ¥{plan.price}
                <span className="ml-1 font-sans text-xs text-ink-faint">税込</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <LineButton size="lg" />
        </div>

        <p className="mt-8 text-center text-[11px] leading-relaxed text-ink-faint">
          ※ 施術内容により時間が前後する場合があります
          <br />
          ※ キャンセルは前日18時までにご連絡ください
        </p>
      </Container>
    </section>
  );
}
