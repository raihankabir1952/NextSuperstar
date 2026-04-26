import Image from "next/image";
import Link from "next/link";
import StarIcon from "@/components/ui/StarIcon";
import type { Contestant } from "@/lib/contestants";

type ContestantCardProps = {
  contestant: Contestant;
};

export default function ContestantCard({ contestant }: ContestantCardProps) {
  return (
    <Link
      href={`/contestants/${contestant.slug}`}
      className="relative block h-[381px] w-full max-w-[345px] overflow-hidden rounded-[50px] shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
    >
      {/* Profile photo */}
      <Image
        src={contestant.profileImage}
        alt={contestant.name}
        fill
        className="object-cover"
        sizes="345px"
      />

      {/* Gradient overlay (bottom darker for readable text) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 pb-10">
        {/* Category tag */}
        <div className="flex items-center gap-[6px]">
          <StarIcon size={20} />
          <span className="text-[16px] font-normal text-white">
            {contestant.category}
          </span>
        </div>

        {/* Name + city */}
        <div className="flex flex-col gap-[6px] text-white">
          <p className="text-[20px] font-medium">
            {contestant.name}, {contestant.age}
          </p>
          <p className="text-[18px] font-normal">{contestant.city}</p>
        </div>
      </div>
    </Link>
  );
}