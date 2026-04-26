import Image from "next/image";
import SectionBadge from "@/components/ui/SectionBadge";
import StarIcon from "@/components/ui/StarIcon";
import { judges } from "@/lib/judges";

export default function JudgesSection() {
  return (
    <section className="w-full px-6 pt-[50px]">
      <div className="flex flex-col items-center gap-[30px]">
        {/* Badge + Heading */}
        <div className="flex flex-col items-center gap-5">
          <SectionBadge>Expert Panel</SectionBadge>
          <h2 className="[font-family:var(--font-cormorant),serif] text-center text-[24px] font-light tracking-[0.72px] text-black">
            The Judges
          </h2>
        </div>

        {/* Judge cards */}
        <div className="flex w-full flex-col items-center gap-5">
          {judges.map((judge) => (
            <div
              key={judge.name}
              className="relative h-[381px] w-full max-w-[345px] overflow-hidden rounded-[50px] shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
            >
              {/* Background photo */}
              <Image
                src={judge.image}
                alt={judge.name}
                fill
                className="object-cover"
                sizes="345px"
              />

              {/* Gradient overlay (bottom darker for text readability) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

              {/* Content (bottom-left) */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 pb-10 text-white">
                {/* Tag with star */}
                <div className="flex items-center gap-[6px]">
                  <StarIcon size={20} />
                  <span className="text-[16px] font-normal">{judge.tag}</span>
                </div>

                {/* Name + role */}
                <div className="flex flex-col gap-[6px]">
                  <p className="text-[20px] font-medium">{judge.name}</p>
                  <p className="text-[18px] font-normal">{judge.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}