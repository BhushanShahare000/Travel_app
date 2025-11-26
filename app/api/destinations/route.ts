import { NextResponse } from "next/server";

export async function GET() {
  const destinations = [
    {
      name: "Antarctica",
      image:
        "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800&q=80",
    },
    {
      name: "Mexico",
      image:
        "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800&q=80",
    },
    {
      name: "Peru",
      image:
        "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
    },
    {
      name: "Scotland",
      image:
        "https://images.unsplash.com/photo-1515704089429-fd06e6668458?w=800&q=80",
    },
  ];
  return NextResponse.json(destinations);
}
