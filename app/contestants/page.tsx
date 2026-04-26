import MobileNavbar from "@/components/layout/MobileNavbar";
import ContestantsHeroSection from "@/components/sections/contestants/ContestantsHeroSection";
import ContestantsListSection from "@/components/sections/contestants/ContestantsListSection";
import VoteCtaSection from "@/components/sections/contestants/VoteCtaSection";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Contestants — Next Superstar",
  description:
    "Meet the contestants competing in Next Superstar. Browse by category and discover Bangladesh's rising talents.",
};

export default function ContestantsPage() {
  return (
    <main className="relative mx-auto w-full max-w-[430px] overflow-x-hidden bg-white shadow-[0_0_40px_rgba(0,0,0,0.06)]">
      <MobileNavbar variant="solid" />
      <ContestantsHeroSection />
      <ContestantsListSection />
      <VoteCtaSection />
      <Footer />
    </main>
  );
}