import Image from "next/image";
import SectionBadge from "@/components/ui/SectionBadge";

const partners = [
  { name: "Apex", logo: "/images/partners/logo-apex.svg" },
  { name: "Keya", logo: "/images/partners/logo-keya.svg" },
  { name: "Lux", logo: "/images/partners/logo-lux.svg" },
  { name: "Pond's", logo: "/images/partners/logo-ponds.svg" },
];

export default function PartnersSection() {
  return (
    <section className="w-full px-6 pt-[100px]">
      <div className="flex flex-col items-center gap-[30px]">
        {/* Badge + Heading */}
        <div className="flex w-full flex-col items-center gap-5">
          <SectionBadge>Sponsors</SectionBadge>
          <h2 className="[font-family:var(--font-cormorant),serif] text-center text-[24px] font-light tracking-[0.72px] text-black">
            Official Partners
          </h2>
        </div>

        {/* Logos: 2 rows × 4 logos each */}
        <div className="flex w-full flex-col gap-5">
          {[0, 1].map((row) => (
            <div key={row} className="flex items-center justify-between">
              {partners.map((partner) => (
                <div
                  key={`${partner.name}-${row}`}
                  className="relative h-[50px] w-[51px]"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
