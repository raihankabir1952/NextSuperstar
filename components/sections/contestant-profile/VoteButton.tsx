"use client";

import { Check } from "lucide-react";
import PrimaryButton from "@/components/ui/PrimaryButton";
import OutlineButton from "@/components/ui/OutlineButton";
import { useAuth } from "@/hooks/useAuth";
import { useVotes } from "@/hooks/useVotes";

type VoteButtonProps = {
  slug: string;
  contestantNumber: number;
};

export default function VoteButton({ slug, contestantNumber }: VoteButtonProps) {
  const { isAuthenticated, login, isLoading: authLoading } = useAuth();
  const {
    hasVoted,
    addVote,
    removeVote,
    voteCount,
    maxVotes,
    isLoading: votesLoading,
  } = useVotes();

  // Prevent flicker while loading
  if (authLoading || votesLoading) {
    return <div className="h-[48px]" />;
  }

  // Already voted - show "You Voted" + Remove Vote button
  if (hasVoted(slug)) {
    return (
      <div className="flex flex-col gap-5">
        <div className="flex w-[158px] flex-col gap-3">
          <div className="flex items-center justify-center gap-[10px]">
            <Check size={24} strokeWidth={2} className="text-[#af8f5b]" />
            <span className="text-[16px] font-semibold text-[#af8f5b]">
              You Voted
            </span>
          </div>
          <OutlineButton onClick={() => removeVote(slug)} className="w-full">
            Remove Vote
          </OutlineButton>
        </div>
        <p className="text-[14px] font-normal text-[#666]">
          Users Can Vote Up to {maxVotes} Participants a Day
        </p>
      </div>
    );
  }

  // Vote handler - auto-login + record vote
  const handleVote = () => {
    // Auto-create voting account on first vote
    if (!isAuthenticated) {
      login();
    }

    const result = addVote(slug);
    if (!result.success && result.reason === "limit_reached") {
      alert(`You can only vote for ${maxVotes} contestants per day.`);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <PrimaryButton onClick={handleVote}>
        Vote Contestant No. {contestantNumber}
      </PrimaryButton>
      {isAuthenticated && (
        <p className="text-[14px] text-[#666]">
          {voteCount}/{maxVotes} votes used today
        </p>
      )}
    </div>
  );
}