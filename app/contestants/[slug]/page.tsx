// import { notFound } from "next/navigation";
// import MobileNavbar from "@/components/layout/MobileNavbar";
// import Footer from "@/components/sections/Footer";
// import BackLink from "@/components/sections/contestant-profile/BackLink";
// import ContestantInfo from "@/components/sections/contestant-profile/ContestantInfo";
// import PhotosSection from "@/components/sections/contestant-profile/PhotosSection";
// import VideosSection from "@/components/sections/contestant-profile/VideosSection";
// import { contestants, getContestantBySlug } from "@/lib/contestants";

// // Pre-generate all known contestant pages at build time
// export function generateStaticParams() {
//   return contestants.map((c) => ({ slug: c.slug }));
// }

// type PageProps = {
//   params: Promise<{ slug: string }>;
// };

// export async function generateMetadata({ params }: PageProps) {
//   const { slug } = await params;
//   const contestant = getContestantBySlug(slug);
//   if (!contestant) return { title: "Contestant Not Found" };
//   return {
//     title: `${contestant.name} — Next Superstar`,
//     description: `${contestant.name}, ${contestant.age} from ${contestant.city}. Competing in ${contestant.category}.`,
//   };
// }

// export default async function ContestantProfilePage({ params }: PageProps) {
//   const { slug } = await params;
//   const contestant = getContestantBySlug(slug);
//   if (!contestant) notFound();

//   return (
//     <main className="relative mx-auto w-full max-w-[430px] overflow-x-hidden bg-white shadow-[0_0_40px_rgba(0,0,0,0.06)]">
//       <MobileNavbar variant="solid" />

//       <div className="flex flex-col gap-[30px] px-6 pt-[50px]">
//         <BackLink />
//         <ContestantInfo contestant={contestant} />
//       </div>

//       <div className="flex flex-col gap-[30px] pt-[60px]">
//         <PhotosSection photos={contestant.photos} contestantName={contestant.name} />
//         <VideosSection
//           thumbnail={contestant.videoThumbnail}
//           videoUrl={contestant.videoUrl}
//           contestantName={contestant.name}
//         />
//       </div>

//       <Footer />
//     </main>
//   );
// }
import { notFound } from "next/navigation";
import MobileNavbar from "@/components/layout/MobileNavbar";
import Footer from "@/components/sections/Footer";
import BackLink from "@/components/sections/contestant-profile/BackLink";
import ContestantInfo from "@/components/sections/contestant-profile/ContestantInfo";
import PhotosSection from "@/components/sections/contestant-profile/PhotosSection";
import VideosSection from "@/components/sections/contestant-profile/VideosSection";
import { contestants, getContestantBySlug } from "@/lib/contestants";

// Pre-generate all known contestant pages at build time
export function generateStaticParams() {
  return contestants.map((c) => ({ slug: c.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const contestant = getContestantBySlug(slug);
  if (!contestant) return { title: "Contestant Not Found" };
  return {
    title: contestant.name + " — Next Superstar",
    description:
      contestant.name +
      ", " +
      contestant.age +
      " from " +
      contestant.city +
      ". Competing in " +
      contestant.category +
      ".",
  };
}

export default async function ContestantProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const contestant = getContestantBySlug(slug);
  if (!contestant) notFound();

  return (
    <main className="relative mx-auto w-full max-w-[430px] overflow-x-hidden bg-white shadow-[0_0_40px_rgba(0,0,0,0.06)]">
      <MobileNavbar variant="solid" authAware />

      <div className="flex flex-col gap-[30px] px-6 pt-[50px]">
        <BackLink />
        <ContestantInfo contestant={contestant} />
      </div>

      <div className="flex flex-col gap-[30px] pt-[60px]">
        <PhotosSection
          photos={contestant.photos}
          contestantName={contestant.name}
        />
        <VideosSection
          thumbnail={contestant.videoThumbnail}
          videoUrl={contestant.videoUrl}
          contestantName={contestant.name}
        />
      </div>

      <Footer />
    </main>
  );
}