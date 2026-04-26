"use client";

import { useState, useEffect, useCallback } from "react";

const VOTES_KEY = "votedContestants";
const MAX_VOTES_PER_DAY = 3;

export function useVotes() {
  const [votedSlugs, setVotedSlugs] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load votes on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem(VOTES_KEY);
      setVotedSlugs(stored ? JSON.parse(stored) : []);
    } catch {
      setVotedSlugs([]);
    }
    setIsLoading(false);
  }, []);

  const persistVotes = useCallback((votes: string[]) => {
    localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
    setVotedSlugs(votes);
  }, []);

  const hasVoted = useCallback(
    (slug: string) => votedSlugs.includes(slug),
    [votedSlugs]
  );

  const addVote = useCallback(
    (slug: string) => {
      if (votedSlugs.includes(slug)) return { success: false, reason: "already_voted" };
      if (votedSlugs.length >= MAX_VOTES_PER_DAY)
        return { success: false, reason: "limit_reached" };
      persistVotes([...votedSlugs, slug]);
      return { success: true };
    },
    [votedSlugs, persistVotes]
  );

  const removeVote = useCallback(
    (slug: string) => {
      persistVotes(votedSlugs.filter((s) => s !== slug));
    },
    [votedSlugs, persistVotes]
  );

  return {
    votedSlugs,
    isLoading,
    hasVoted,
    addVote,
    removeVote,
    voteCount: votedSlugs.length,
    maxVotes: MAX_VOTES_PER_DAY,
  };
}