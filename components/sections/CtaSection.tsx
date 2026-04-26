import Link from "next/link";
import { Calendar, Trophy, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PrimaryButton from "@/components/ui/PrimaryButton";

type Highlight = {
  title: string;
  value: string;
  icon: LucideIcon;
};

const highlights: Highlight[] = [
  { title: "Application\nDeadline", value: "April 20, 2026", icon: Calendar },
  { title: "Prize\nPackage", value: "BDT 1 Lakh", icon: Trophy },
  { title: "Audition\nCities", value: "All 64 Districts", icon: MapPin },
];

export default function CtaSection() {
  return (
    <section className="w-full pt-[140px]">
      <div className="flex w-full flex-col items-center justify-center gap-[50px] bg-[rgba(238,231,209,0.24)] px-6 py-[50px]">
        {/* Heading + button */}
        <div className="flex w-full flex-col items-center justify-center gap-[30px]">
          <div className="flex w-full flex-col items-center gap-5 text-center">
            <h2 className="[font-family:var(--font-montserrat),sans-serif] text-[24px] font-medium text-black">
              Begin Your Stardom
            </h2>
            <p className="text-[16px] font-medium text-black">
              Applications open April 20, 2026 • Limited spots available
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-3">
            <PrimaryButton as={Link} href="/register" className="h-[44px]">
              Create Account &amp; Start Application
            </PrimaryButton>
            <p className="text-center text-[12px] text-black">
              Free · Under 2 minutes · All 64 districts welcome
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#af8f5b]/40" />

        {/* 3 highlights row */}
        <div className="flex w-full max-w-[345px] items-start justify-between">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.value}
                className="flex flex-col items-center justify-center gap-5 text-center"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#af8f5b] p-[2px]">
                  <Icon size={22} strokeWidth={1.5} className="text-[#af8f5b]" />
                </div>
                <div className="flex flex-col gap-[10px]">
                  <p className="whitespace-pre-line text-[14px] font-medium text-black">
                    {item.title}
                  </p>
                  <p className="text-[14px] font-normal text-black">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
