import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import HowToApplySection from "@/components/sections/HowToApplySection";
import PartnersSection from "@/components/sections/PartnersSection";
import CtaSection from "@/components/sections/CtaSection";
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="relative mx-auto w-full max-w-[430px] overflow-x-hidden bg-white shadow-[0_0_40px_rgba(0,0,0,0.06)]">
      <HeroSection />
      <AboutSection />
      <CategoriesSection />
      <HowToApplySection />
      <PartnersSection />
      <CtaSection />
      <Footer />
    </main>
  );
}