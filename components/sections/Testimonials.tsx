import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteImages } from "@/lib/site-images";

const reviews = [
  {
    name: "M.K. さん",
    age: "30代 · 会社員",
    course: "リラックスコース",
    text: "仕事と育児で常に疲れていましたが、施術後は肩が下がる感覚。スタッフの方の説明も丁寧で、安心して任せられました。月1の自分へのご褒美になっています。",
    avatar: siteImages.testimonials[0],
  },
  {
    name: "A.S. さん",
    age: "40代 · フリーランス",
    course: "全身整体",
    text: "完全予約制なので、周りを気にせずリラックスできるのが魅力。慢性的な肩こりが軽くなり、夜の眠りも深くなった気がします。",
    avatar: siteImages.testimonials[1],
  },
  {
    name: "Y.T. さん",
    age: "30代 · 産後6ヶ月",
    course: "ヘッドケア",
    text: "産後の肩こりと頭痛に悩んでいました。力加減が絶妙で、終わった後は頭がすっきり。女性スタッフのみなので、気兼ねなく通えています。",
    avatar: siteImages.testimonials[2],
  },
];

export function Testimonials() {
  return (
    <section className="section-pad bg-cream-100">
      <Container wide>
        <SectionHeading
          label="Voice"
          title="お客様の声"
          description="※ 個人の感想であり、効果には個人差があります。"
        />

        <ul className="grid gap-6 sm:grid-cols-3">
          {reviews.map((review) => (
            <li
              key={review.name}
              className="flex flex-col overflow-hidden rounded-sm bg-white shadow-soft transition-shadow duration-300 hover:shadow-card"
            >
              <div className="relative h-36 w-full">
                <Image
                  src={review.avatar}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink">{review.name}</p>
                    <p className="text-[11px] text-ink-faint">{review.age}</p>
                  </div>
                </div>
                <p className="flex-1 text-[14px] leading-[1.95] text-ink-muted">
                  {review.text}
                </p>
                <p className="mt-5 text-[10px] tracking-wideish text-accent">
                  {review.course}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
