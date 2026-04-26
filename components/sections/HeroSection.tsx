import Image from "next/image";
import Link from "next/link";
import MobileNavbar from "@/components/layout/MobileNavbar";
import PrimaryButton from "@/components/ui/PrimaryButton";
import StarIcon from "@/components/ui/StarIcon";

export default function HeroSection() {
  return (
    <section className="relative h-[720px] w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-bg.png"
          alt="Next Superstar"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Subtle dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Navbar */}
      <MobileNavbar variant="transparent" />

      {/* Centered hero content - pointer-events-none so it doesn't block navbar clicks */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
        <div className="pointer-events-auto flex w-full flex-col items-center gap-6">
          {/* Title row with stars */}
          <div className="flex w-full items-center justify-between">
            <StarIcon size={30} />
            <h1 className="[font-family:var(--font-montserrat),sans-serif] whitespace-nowrap text-[28px] font-medium text-white">
              Next Superstar
            </h1>
            <StarIcon size={30} />
          </div>

          {/* Subtitle */}
          <p className="w-full text-center text-[16px] font-medium text-white">
            Discover the Next Superstars of Bangladesh
          </p>

          {/* CTA Button */}
          <PrimaryButton as={Link} href="/register">
            Start Your Journey
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}