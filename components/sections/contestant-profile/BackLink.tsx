import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function BackLink() {
  return (
    <Link
      href="/contestants"
      className="flex items-center justify-center gap-[10px] self-start text-[#666]"
    >
      <ChevronLeft size={20} strokeWidth={2} />
      <span className="text-[14px] font-normal leading-[16.5px]">
        Back to Contestants
      </span>
    </Link>
  );
}