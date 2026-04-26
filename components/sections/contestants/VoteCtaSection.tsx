import Link from "next/link";
import PrimaryButton from "@/components/ui/PrimaryButton";

export default function VoteCtaSection() {
  return (
    <section className="w-full pt-[80px]">
      <div className="flex flex-col items-center gap-[30px] bg-[rgba(238,231,209,0.24)] px-6 py-[50px]">
        <div className="flex w-full flex-col items-center gap-5 text-center">
          <h2 className="[font-family:var(--font-montserrat),sans-serif] text-[24px] font-medium text-black">
            Vote for Your Favorite Contestant
          </h2>
          <p className="text-[16px] font-medium text-black">
            Public voting opens during live shows. Create a free account to
            support your favorite contestant.
          </p>
        </div>

        <PrimaryButton as={Link} href="/register" className="h-[44px]">
          Create Voting Account
        </PrimaryButton>
      </div>
    </section>
  );
}