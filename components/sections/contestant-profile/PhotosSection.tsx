import Image from "next/image";

type PhotosSectionProps = {
  photos: string[];
  contestantName: string;
};

export default function PhotosSection({ photos, contestantName }: PhotosSectionProps) {
  return (
    <section className="flex flex-col gap-5 px-6">
      <h2 className="text-[20px] font-normal text-black">Photos</h2>
      <div className="flex w-full items-center justify-between gap-2">
        {photos.map((photo, idx) => (
          <div
            key={photo}
            className="relative h-[108px] w-[101px] overflow-hidden rounded-[35px]"
          >
            <Image
              src={photo}
              alt={`${contestantName} photo ${idx + 1}`}
              fill
              className="object-cover"
              sizes="101px"
            />
          </div>
        ))}
      </div>
    </section>
  );
}