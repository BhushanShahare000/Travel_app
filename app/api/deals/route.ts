import { NextResponse } from "next/server";

export const GET = () => {
  const deals = [
    {
      id: 1,
      title: "Antarctica Classic in Depth",
      category: "Marine",
      days: 13,
      from: "Ushuaia to Ushuaia",
      originalPrice: 11790,
      discountedPrice: 8259,
      startDate: "Dec 01, 2025",
      image:
        "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800&q=80",
    },
    {
      id: 2,
      title: "Torres del Paine - The W Trek",
      category: "Active",
      days: 6,
      from: "Puerto Natales to Puerto Natales",
      originalPrice: 2949,
      discountedPrice: 2507,
      startDate: "Apr 18, 2026",
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    },
    {
      id: 3,
      title: "Serengeti to Victoria Falls",
      category: "18-to-thirtysomethings",
      days: 20,
      from: "Nairobi to Victoria Falls",
      originalPrice: 3149,
      discountedPrice: 2484,
      startDate: "Dec 10, 2026",
      image:
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    },
    {
      id: 4,
      title: "Iceland Complete Adventure",
      category: "Active",
      days: 8,
      from: "Reykjavik to Reykjavik",
      originalPrice: 4299,
      discountedPrice: 3439,
      startDate: "Jun 15, 2026",
      image:
        "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=800&q=80",
    },
  ];

  return NextResponse.json(deals);
};
