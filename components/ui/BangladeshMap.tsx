import Image from "next/image";

// Each piece has its exact position within a 291×400 map area
const mapPieces = [
  // Rangpur (উত্তর) — BD-F
  { id: "bd-f", name: "Rangpur", top: 0.37, left: 5.08, width: 112.23, height: 111.77 },

  // Rajshahi (পশ্চিম) — BD-E
  { id: "bd-e", name: "Rajshahi", top: 94.4, left: 0.23, width: 112.64, height: 100.45 },

  // Dhaka (কেন্দ্র) — BD-C
  { id: "bd-c", name: "Dhaka", top: 83.54, left: 80.61, width: 121.73, height: 177.42 },

  // Sylhet (উত্তর-পূর্ব) — BD-G
  { id: "bd-g", name: "Sylhet", top: 98.97, left: 182.26, width: 97.87, height: 83.69 },

  // Khulna (দক্ষিণ-পশ্চিম) — BD-D
  { id: "bd-d", name: "Khulna", top: 166.87, left: 34.43, width: 87.45, height: 172.26 },

  // Chittagong (দক্ষিণ-পূর্ব) — BD-B
  { id: "bd-b", name: "Chittagong", top: 162.84, left: 157.83, width: 132.97, height: 236.88 },

  // Barishal (দক্ষিণ-মধ্য) — BD-A
  { id: "bd-a", name: "Barishal", top: 243.96, left: 115.68, width: 62.46, height: 85.2 },
];

// Original Figma map dimensions
const MAP_WIDTH = 291;
const MAP_HEIGHT = 400;

type BangladeshMapProps = {
  className?: string;
};

export default function BangladeshMap({ className = "" }: BangladeshMapProps) {
  return (
    <div
      className={"relative " + className}
      style={{
        width: MAP_WIDTH,
        height: MAP_HEIGHT,
        maxWidth: "100%",
      }}
    >
      {mapPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute"
          style={{
            top: (piece.top / MAP_HEIGHT) * 100 + "%",
            left: (piece.left / MAP_WIDTH) * 100 + "%",
            width: (piece.width / MAP_WIDTH) * 100 + "%",
            height: (piece.height / MAP_HEIGHT) * 100 + "%",
          }}
        >
          <Image
            src={"/images/bangladesh-map/" + piece.id + ".svg"}
            alt={piece.name + " division"}
            fill
            className="object-contain"
            priority
          />
        </div>
      ))}
    </div>
  );
}