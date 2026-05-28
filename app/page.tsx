import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingLineButton } from "@/components/layout/FloatingLineButton";
import { Hero } from "@/components/sections/Hero";
import { HeroIntro } from "@/components/sections/HeroIntro";
import { Concerns } from "@/components/sections/Concerns";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { Reasons } from "@/components/sections/Reasons";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { StoreInfo } from "@/components/sections/StoreInfo";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HeroIntro />
        <Concerns />
        <Services />
        <Pricing />
        <Reasons />
        <Testimonials />
        <FAQ />
        <StoreInfo />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingLineButton />
    </>
  );
}
