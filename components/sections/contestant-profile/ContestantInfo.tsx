import Image from "next/image";
import StarIcon from "@/components/ui/StarIcon";
import VoteButton from "./VoteButton";
import type { Contestant } from "@/lib/contestants";

type ContestantInfoProps = {
  contestant: Contestant;
};

export default function ContestantInfo({ contestant }: ContestantInfoProps) {
  return (
    <div className="flex w-full flex-col items-center gap-10">
      {/* Profile photo */}
      <div className="relative h-[367px] w-full max-w-[345px] overflow-hidden rounded-[72px]">
        <Image
          src={contestant.profileImage}
          alt={contestant.name}
          fill
          className="object-cover"
          sizes="345px"
          priority
        />
      </div>

      {/* Info block */}
      <div className="flex w-full flex-col items-start gap-[30px]">
        {/* Contestant number with star */}
        <div className="flex items-center gap-[10px]">
          <StarIcon size={24} />
          <p className="text-[20px] font-medium leading-[33px] tracking-[0.44px] text-[#af8f5b]">
            Contestant No. {contestant.number}
          </p>
        </div>

        {/* Details */}
        <div className="flex w-full flex-col gap-[15px]">
          <div className="flex flex-col gap-3">
            <p className="text-[20px] font-normal tracking-[0.44px] text-black">
              {contestant.name}, {contestant.age}
            </p>
            <p className="text-[20px] font-normal tracking-[0.44px] text-black">
              {contestant.city}, {contestant.country}
            </p>
          </div>

          <p className="text-[20px] font-normal leading-[33px] tracking-[0.44px] text-black">
            Current Stage: {contestant.stage}
          </p>

          {/* Category pill */}
          <div className="inline-flex w-fit items-center justify-center rounded-[10px] bg-[rgba(227,203,166,0.2)] px-[10px] py-[3px]">
            <span className="text-[16px] font-medium text-[#af8f5b]">
              {contestant.category}
            </span>
          </div>
        </div>

        {/* Vote button (handles all states) */}
        <VoteButton slug={contestant.slug} contestantNumber={contestant.number} />
      </div>
    </div>
  );
}