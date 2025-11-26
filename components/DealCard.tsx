"use client";
import Image from "next/image";

export default function DealCard({
  title,
  category,
  days,
  from,
  originalPrice,
  discountedPrice,
  startDate,
  image,
}: any) {
  return (
    <div className="text-left  overflow-hidden flex flex-col">
      <Image
        src={image}
        alt={title}
        width={400}
        height={250}
        className="object-cover h-56 w-full"
      />
      <div className="p-4 flex flex-col justify-between flex-1">
        <p className="text-xs uppercase text-gray-500 mb-1">{category}</p>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-600 mt-1">
          {days} days • {from}
        </p>
        <p className="text-sm mt-3">
          From{" "}
          <span className="line-through text-gray-400">
            ${originalPrice.toLocaleString()}
          </span>{" "}
          <span className="font-bold text-purple-700">
            ${discountedPrice.toLocaleString()}
          </span>{" "}
          on {startDate}
        </p>
        <hr className="h-0.5 mt-2 border-0 bg-gray-300" />
        <a
          href="#"
          className="mt-4 text-right text-purple-600 hover:underline text-sm font-semibold"
        >
          View tour
        </a>
      </div>
    </div>
  );
}
