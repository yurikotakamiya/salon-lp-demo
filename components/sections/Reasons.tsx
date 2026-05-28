import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/lib/site-images";

const reasons = [
  {
    number: "01",
    title: "完全予約制",
    description:
      "1日の施術枠を限定し、お客様お一人ずつ丁寧に対応。待ち時間や他のお客様との接触がなく、心からリラックスいただけます。",
  },
  {
    number: "02",
    title: "女性スタッフ対応",
    description:
      "施術はすべて女性スタッフが担当。産後の方や、体に触られることへの不安がある方も、安心してご来院ください。",
  },
  {
    number: "03",
    title: "落ち着いた空間",
    description:
      "白とベージュを基調にした、ミニマルで清潔感のある内装。柔らかな照明とアロマで、日常の喧騒を忘れるひとときを。",
  },
];

export function Reasons() {
  return (
    <section className="section-pad bg-white">
      <Container wide>
        <SectionHeading label="Why Us" title="凛が選ばれる理由" />

        <div className="mb-14 overflow-hidden rounded-sm shadow-soft">
          <ImagePlaceholder
            label="リラックスする女性（イメージ）"
            aspect="wide"
            src={siteImages.salon}
          />
        </div>

        <ol className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {reasons.map((reason) => (
            <li key={reason.number} className="group">
              <span className="block font-serif text-3xl text-accent/30 transition-colors duration-300 group-hover:text-accent/60">
                {reason.number}
              </span>
              <h3 className="mt-4 font-serif text-lg text-ink sm:text-xl">
                {reason.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.9] text-ink-muted">
                {reason.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
