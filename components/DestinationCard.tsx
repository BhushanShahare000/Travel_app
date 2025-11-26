"use client";
import Image from "next/image";

export default function DestinationCard({ name, image }: any) {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-md">
      <Image
        src={image}
        alt={name}
        width={400}
        height={300}
        className="object-cover h-64 w-full"
      />
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <h3 className="text-white text-2xl font-bold">{name}</h3>
      </div>
    </div>
  );
}
