import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/lib/site-images";

const concerns = [
  {
    title: "肩こり",
    description:
      "デスクワークや家事で、首・肩がいつも重い。マッサージしてもすぐ戻ってしまう。",
    num: "01",
    image: siteImages.concerns.shoulder,
  },
  {
    title: "慢性的な疲れ",
    description:
      "休日に寝ても回復しない。気力が続かず、自分の時間が持てない。",
    num: "02",
    image: siteImages.concerns.fatigue,
  },
  {
    title: "睡眠の浅さ",
    description:
      "寝ても疲れが取れない。夜中に目が覚める、朝起きるのがつらい。",
    num: "03",
    image: siteImages.concerns.sleep,
  },
  {
    title: "産後疲れ",
    description:
      "抱っこや授乳で体が歪み、腰・背中・肩に負担がかかり続けている。",
    num: "04",
    image: siteImages.concerns.postpartum,
  },
];

export function Concerns() {
  return (
    <section id="concerns" className="section-pad bg-cream-100">
      <Container wide>
        <SectionHeading
          label="Concerns"
          title="こんなお悩み、ありませんか？"
          description="症状の表面だけでなく、生活リズムや姿勢のクセまで丁寧に伺い、根本から整えます。"
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {concerns.map((item) => (
            <li
              key={item.title}
              className="group overflow-hidden rounded-sm bg-white shadow-soft transition-shadow duration-300 hover:shadow-card"
            >
              <ImagePlaceholder
                label={item.title}
                aspect="video"
                src={item.image}
                className="rounded-none"
              />
              <div className="p-7 sm:p-8">
                <span className="font-serif text-sm text-accent/60 transition-colors group-hover:text-accent">
                  {item.num}
                </span>
                <h3 className="mt-2 font-serif text-xl text-ink">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.9] text-ink-muted">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
