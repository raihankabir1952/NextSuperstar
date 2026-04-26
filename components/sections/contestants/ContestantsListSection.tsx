"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import OutlineButton from "@/components/ui/OutlineButton";
import { contestants } from "@/lib/contestants";
import CategoryFilter, { type CategoryFilterValue } from "./CategoryFilter";
import ContestantCard from "./ContestantCard";

export default function ContestantsListSection() {
  const [category, setCategory] = useState<CategoryFilterValue>("All");

  const filtered = useMemo(() => {
    if (category === "All") return contestants;
    return contestants.filter((c) => c.category === category);
  }, [category]);

  return (
    <>
      <CategoryFilter value={category} onChange={setCategory} />

      <section className="w-full px-6 pt-[30px]">
        <div className="flex flex-col items-center gap-5">
          {/* Cards */}
          {filtered.length > 0 ? (
            filtered.map((contestant) => (
              <ContestantCard
                key={contestant.slug}
                contestant={contestant}
              />
            ))
          ) : (
            <p className="py-10 text-[16px] text-[#666]">
              No contestants in this category yet.
            </p>
          )}

          {/* View All button */}
          <OutlineButton as={Link} href="/contestants">
            View All Contestants
          </OutlineButton>
        </div>
      </section>
    </>
  );
}