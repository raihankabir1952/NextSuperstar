"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const categories = ["All", "Acting", "Dancing", "Modelling"] as const;
export type CategoryFilterValue = (typeof categories)[number];

type CategoryFilterProps = {
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
};

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex w-full items-center justify-between px-6 pt-[30px]">
      <p className="text-[16px] font-normal text-black">Category</p>

      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          className="flex h-10 items-center justify-center gap-[10px] rounded-[10px] border border-[#af8f5b] px-4 py-[10px]"
        >
          <span className="text-[16px] font-medium text-[#af8f5b]">{value}</span>
          <ChevronDown
            size={20}
            className={`text-[#af8f5b] transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <>
            {/* Click-away overlay */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setOpen(false)}
            />
            {/* Dropdown menu */}
            <div className="absolute right-0 top-full z-20 mt-1 min-w-[120px] overflow-hidden rounded-[10px] border border-[#af8f5b] bg-white shadow-md">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onChange(cat);
                    setOpen(false);
                  }}
                  className={`block w-full px-4 py-2 text-left text-[14px] transition ${
                    value === cat
                      ? "bg-[#af8f5b] text-white"
                      : "text-black hover:bg-[#af8f5b]/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}