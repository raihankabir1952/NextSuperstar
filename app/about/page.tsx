import MobileNavbar from "@/components/layout/MobileNavbar";
import AboutHeroSection from "@/components/sections/about/AboutHeroSection";
import WhoCanApplySection from "@/components/sections/about/WhoCanApplySection";
import JudgesSection from "@/components/sections/about/JudgesSection";
import AboutCtaSection from "@/components/sections/about/AboutCtaSection";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "About — Next Superstar",
  description:
    "Learn about Next Superstar — Bangladesh's premier reality talent show. Eligibility, judges, and how to apply.",
};

export default function AboutPage() {
  return (
    <main className="relative mx-auto w-full max-w-[430px] overflow-x-hidden bg-white shadow-[0_0_40px_rgba(0,0,0,0.06)]">
      <MobileNavbar variant="solid" />
      <AboutHeroSection />
      <WhoCanApplySection />
      <JudgesSection />
      <AboutCtaSection />
      <Footer />
    </main>
  );
}