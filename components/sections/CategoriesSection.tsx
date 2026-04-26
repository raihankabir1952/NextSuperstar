import Image from "next/image";
import { Film, Music, Camera } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionBadge from "@/components/ui/SectionBadge";

type Category = {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
};

const categories: Category[] = [
  {
    title: "Acting",
    description:
      "Showcase your emotions and expressions and captivate audiences with your acting",
    image: "/images/categories/category-acting.jpg",
    icon: Film,
  },
  {
    title: "Dancing",
    description:
      "Express yourself through movement and mesmerize with your choreography",
    image: "/images/categories/category-dancing.jpg",
    icon: Music,
  },
  {
    title: "Modelling",
    description: "Display grace, confidence, and style on the runway",
    image: "/images/categories/category-modelling.jpg",
    icon: Camera,
  },
];

export default function CategoriesSection() {
  return (
    <section className="w-full px-6 pt-[100px]">
      <div className="flex flex-col items-center gap-[30px]">
        {/* Badge + Heading */}
        <div className="flex flex-col items-center gap-5">
          <SectionBadge>Talent</SectionBadge>
          <h2 className="[font-family:var(--font-cormorant),serif] text-center text-[24px] font-light tracking-[0.72px] text-black">
            Competition Categories
          </h2>
        </div>

        {/* Cards stacked */}
        <div className="flex w-full flex-col items-center gap-5">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="relative h-[404px] w-full max-w-[345px] overflow-hidden rounded-[50px] shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
              >
                {/* Background image */}
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover"
                />

                {/* Brown overlay */}
                <div className="absolute inset-0 bg-[rgba(98,76,41,0.54)]" />

                {/* Content (bottom-left) */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 pb-[30px]">
                  {/* Icon circle */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                    <Icon size={24} className="text-white" strokeWidth={1.5} />
                  </div>

                  {/* Title + description */}
                  <div className="flex flex-col gap-[6px] text-white">
                    <h3 className="text-[20px] font-medium">
                      {category.title}
                    </h3>
                    <p className="text-[14px] font-medium leading-[22.75px] text-white/90">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
