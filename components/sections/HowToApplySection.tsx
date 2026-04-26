import { Fragment } from "react";
import SectionBadge from "@/components/ui/SectionBadge";

const steps = [
  {
    title: "Create Account",
    description:
      "Sign up with your name, email and password. Takes under 2 minutes.",
  },
  {
    title: "Choose Your Category",
    description:
      "Select Modeling, Dance, or Acting. You may only apply in one category.",
  },
  {
    title: "Upload Photos / Video",
    description:
      "Upload two high-quality photos and a link to your performance video.",
  },
  {
    title: "Submit Application",
    description:
      "Review your details and submit. Save progress and return any time.",
  },
  {
    title: "Shortlisting",
    description:
      "Shortlisted contestants will be notified by email with next steps.",
  },
];

export default function HowToApplySection() {
  return (
    <section className="w-full px-6 pt-[100px]">
      <div className="flex flex-col items-center gap-10">
        {/* Badge + Heading */}
        <div className="flex w-full flex-col items-center gap-5">
          <SectionBadge>Process</SectionBadge>
          <h2 className="[font-family:var(--font-cormorant),serif] text-center text-[24px] font-light tracking-[0.72px] text-black">
            How to Apply
          </h2>
        </div>

        {/* Steps */}
        <div className="flex w-full max-w-[345px] flex-col items-center gap-[10px]">
          {steps.map((step, idx) => (
            <Fragment key={step.title}>
              {/* Number circle */}
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-full border-[1.5px] border-[#af8f5b]">
                <span className="text-[18px] font-semibold text-[#af8f5b]">
                  {idx + 1}
                </span>
              </div>

              {/* Title + description */}
              <div className="flex flex-col items-center gap-3 text-center">
                <p className="text-[16px] font-medium text-black">
                  {step.title}
                </p>
                <p className="text-[16px] font-normal text-[#666]">
                  {step.description}
                </p>
              </div>

              {/* Vertical connector (not after last item) */}
              {idx < steps.length - 1 && (
                <div className="h-10 w-px bg-[#af8f5b]" />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
