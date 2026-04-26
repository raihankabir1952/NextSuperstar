import Image from "next/image";

interface VideosSectionProps {
  thumbnail: string;
  videoUrl: string;
  contestantName: string;
}

export default function VideosSection({
  thumbnail,
  videoUrl,
  contestantName,
}: VideosSectionProps) {
  return (
    <section className="flex flex-col gap-5 px-6">
      <h2 className="text-[20px] font-normal text-black">Videos</h2>

      <a
        href={videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block h-[108px] w-[102px] overflow-hidden rounded-[35px]"
      >
        <Image
          src={thumbnail}
          alt={contestantName}
          fill
          className="object-cover"
          sizes="102px"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/40">
            <PlayIcon />
          </div>
        </div>
      </a>
    </section>
  );
}

function PlayIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="white"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}