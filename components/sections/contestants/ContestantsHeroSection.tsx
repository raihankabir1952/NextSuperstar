import SectionBadge from "@/components/ui/SectionBadge";

export default function ContestantsHeroSection() {
  return (
    <section className="w-full px-6 pt-[50px]">
      <div className="flex flex-col items-center gap-5">
        <SectionBadge>Contestant Search</SectionBadge>
        <h1 className="[font-family:var(--font-cormorant),serif] text-center text-[24px] font-light tracking-[0.72px] text-black">
          Meet the Contestants
        </h1>
      </div>
    </section>
  );
}