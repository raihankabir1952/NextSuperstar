import Image from "next/image";
import SectionBadge from "@/components/ui/SectionBadge";

export default function AboutHeroSection() {
  return (
    <section className="w-full px-6 pt-[50px]">
      <div className="flex flex-col items-center gap-[30px]">
        {/* Badge + Heading */}
        <div className="flex flex-col items-center gap-5">
          <SectionBadge>About</SectionBadge>
          <h1 className="[font-family:var(--font-cormorant),serif] text-center text-[24px] font-light tracking-[0.72px] text-black">
            Discover the Next Superstar of Bangladesh
          </h1>
        </div>

        {/* Photo with gold backdrop shape */}
        <div className="relative h-[342px] w-full max-w-[344px]">
          {/* Gold decorative shape (bottom-right) */}
          <div className="absolute right-0 top-[42px] h-[300px] w-[calc(100%-27px)] rounded-br-[50px] rounded-tl-[50px] bg-[rgba(200,173,85,0.37)]" />

          {/* Foreground photo (top-left) */}
          <div className="absolute left-0 right-[23px] top-0 h-[321px] overflow-hidden rounded-br-[50px] rounded-tl-[50px]">
            <Image
              src="/images/about/about-models.jpg"
              alt="Next Superstar contestants"
              fill
              className="object-cover"
              sizes="321px"
            />
          </div>
        </div>

        {/* Long description */}
        <p className="text-[16px] font-normal leading-[22px] text-[#666]">
          Next Superstar is a completely new genre of reality talent show, where
          new stars of the country will be discovered in three categories—
          Modeling, Dance, and Acting. There will be opportunities to register
          from any corner of the country. From the registration phase to the
          Grand Live Finale throughout the entire journey, viewers will be able
          to see how the contestants are improving themselves, transforming, and
          emerging as true stars. A first-of-its-kind reality talent show that
          uncovers extraordinary performers across Modelling, Dance, and Acting
          from every corner of the country. This is not just a competition, but
          a unique platform for talent development and dream fulfillment.
        </p>
      </div>
    </section>
  );
}