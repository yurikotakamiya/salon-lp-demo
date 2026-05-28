import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { LineButton } from "@/components/ui/LineButton";
import { siteImages } from "@/lib/site-images";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={siteImages.cta}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/65" />
      </div>

      <Container className="relative section-pad text-center">
        <p className="section-label text-accent-light">Reservation</p>
        <h2 className="mx-auto max-w-lg font-serif text-2xl font-medium leading-snug text-white sm:text-4xl">
          まずは、ゆっくり
          <br />
          お話しませんか。
        </h2>
        <p className="mx-auto mt-6 max-w-md text-[15px] leading-[2] text-white/75">
          LINEから空き状況の確認・ご予約が可能です。
          ご不明点もお気軽にお問い合わせください。
        </p>
        <div className="mt-10 flex justify-center">
          <LineButton variant="line" size="lg" />
        </div>
      </Container>
    </section>
  );
}
