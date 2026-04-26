import { Award, Target } from "lucide-react";
import SectionBadge from "@/components/ui/SectionBadge";
import BangladeshMap from "@/components/ui/BangladeshMap";

const featuredDistricts = [
  "Dhaka",
  "Sylhet",
  "Khulna",
  "Rajshahi",
  "Rangpur",
  "Chittagong",
  "Barishal",
  "Comilla",
];

const requirements = [
  "Applicants must be between 18 and 27 years of age within the current calendar year.",
  "Applicants must be unmarried and not pregnant at the time of application.",
  "Proficiency in English communication is mandatory.",
  "Applicants must have no criminal record, including arrests or convictions.",
  "Applicants must be in sound physical and mental health and free from contagious diseases.",
  "Applicants must agree to comply fully with all organizational policies and regulations.",
];

export default function WhoCanApplySection() {
  return (
    <section className="w-full px-6 pt-[50px]">
      <div className="flex flex-col items-center gap-[30px]">
        {/* Badge + Heading */}
        <div className="flex flex-col items-center gap-5">
          <SectionBadge>About</SectionBadge>
          <h2 className="[font-family:var(--font-cormorant),serif] text-center text-[24px] font-light tracking-[0.72px] text-black">
            Who Can Apply
          </h2>
        </div>

        {/* Map + districts overlay */}
        <div className="relative flex h-[400px] w-full max-w-[345px] items-center justify-center">
          {/* Map (positioned absolutely behind content) */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <BangladeshMap />
          </div>

          {/* Districts overlay */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-6 px-2">
            <p className="text-center text-[24px] font-semibold text-[#af8f5b]">
              All 64 Districts Welcome
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {featuredDistricts.map((district) => (
                <div
                  key={district}
                  className="flex items-center justify-center rounded-[10px] border border-[#af8f5b] bg-white p-[10px]"
                >
                  <span className="text-[14px] font-medium text-[#af8f5b]">
                    {district}
                  </span>
                </div>
              ))}
              <span className="text-[14px] font-medium text-[#af8f5b]">
                +56 more
              </span>
            </div>
          </div>
        </div>

        {/* Requirements card */}
        <div className="w-full max-w-[345px] rounded-[12px] border border-[#af8f5b] bg-white px-5 py-[30px]">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-[10px]">
              <div className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#af8f5b] p-[2px]">
                <Award size={16} className="text-white" strokeWidth={2} />
              </div>
              <p className="text-[20px] font-medium text-[#666]">
                Requirements
              </p>
            </div>

            <ul className="flex flex-col gap-6">
              {requirements.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <Target
                    size={20}
                    className="shrink-0 text-[#af8f5b]"
                    strokeWidth={1.5}
                  />
                  <span className="flex-1 text-[16px] font-medium text-[#666]">
                    {req}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}