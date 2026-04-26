import type { ReactNode } from "react";

type SectionBadgeProps = {
  children: ReactNode;
};

export default function SectionBadge({ children }: SectionBadgeProps) {
  return (
    <div className="inline-flex items-center justify-center rounded-[10px] bg-[#af8f5b] px-[30px] py-[11px] text-[12px] font-normal uppercase leading-4 tracking-[1.2px] text-white">
      {children}
    </div>
  );
}
