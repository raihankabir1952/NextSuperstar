import Link from "next/link";
import PrimaryButton from "@/components/ui/PrimaryButton";

export default function AboutCtaSection() {
  return (
    <section className="w-full pt-[80px]">
      <div className="flex flex-col items-center justify-center bg-[rgba(238,231,209,0.24)] px-6 py-[50px]">
        <div className="flex w-full flex-col items-center justify-center gap-[30px]">
          <div className="flex w-full flex-col items-center justify-center gap-5 text-center">
            <h2 className="[font-family:var(--font-montserrat),sans-serif] text-[24px] font-medium text-black">
              Your Story Starts Right Here
            </h2>
            <p className="text-[16px] font-medium text-black">
              Applications open April 20, 2026. Limited spots available across
              all 64 districts. Free to apply.
            </p>
          </div>

          <PrimaryButton as={Link} href="/register" className="h-[44px]">
            Start Your Journey
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}