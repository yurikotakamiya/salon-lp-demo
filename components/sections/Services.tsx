import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/lib/site-images";

const services = [
  {
    name: "全身整体",
    duration: "60分",
    description:
      "骨格・筋肉のバランスを整え、姿勢のクセや偏りをケア。首肩・腰・骨盤周りを中心に、全身をゆっくりほぐします。",
    tag: "人気 No.1",
    image: siteImages.treatment,
  },
  {
    name: "ヘッドケア",
    duration: "45分",
    description:
      "頭皮・首・肩を重点的に。眼精疲労や頭の重さ、睡眠の質の低下に。施術後は頭がすっきり軽くなる方が多いです。",
    tag: null,
    image: siteImages.head,
  },
  {
    name: "リラックスコース",
    duration: "90分",
    description:
      "全身整体にヘッドケアを組み合わせた、当サロンいち推しのコース。心身ともに深くリセットしたい方へ。",
    tag: "おすすめ",
    image: siteImages.relax,
  },
];

export function Services() {
  return (
    <section id="services" className="section-pad bg-white">
      <Container wide>
        <SectionHeading
          label="Menu"
          title="施術メニュー"
          description="お体の状態やご希望に合わせて、最適なコースをご提案します。"
        />

        <div className="space-y-16 sm:space-y-24">
          {services.map((service, index) => (
            <article
              key={service.name}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <ImagePlaceholder
                label={service.name}
                aspect="portrait"
                src={service.image}
                className="rounded-sm shadow-soft"
              />
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  {service.tag && (
                    <span className="bg-accent-pale px-3 py-1 text-[10px] font-medium tracking-wide text-accent-dark">
                      {service.tag}
                    </span>
                  )}
                  <span className="text-xs tracking-wide text-ink-faint">
                    {service.duration}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-ink sm:text-3xl">
                  {service.name}
                </h3>
                <p className="mt-5 text-[15px] leading-[2] text-ink-muted">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
