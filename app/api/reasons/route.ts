import { NextResponse } from "next/server";

export const GET = () => {
  const reasons = [
    {
      title: "Guides so good we call them CEOs",
      description:
        "Our Chief Experience Officers have local smarts, big energy, and serious skills to make your trip unforgettable.",
      icon: "🧭",
    },
    {
      title: "Small groups, lots of passports",
      description:
        "Small groups mean big connections. And with travellers from all over, every trip feels globally inspired.",
      icon: "🌍",
    },
    {
      title: "As ungrouped as it gets",
      description:
        "The safety of a group, with freedom to explore on your own terms.",
      icon: "🛫",
    },
    {
      title: "Immersive experiences are how we roll",
      description:
        "Get hands-on with culture, food, and local life. No sidelines, just full-on adventure.",
      icon: "🎭",
    },
    {
      title: "Doing good has never been so fun",
      description:
        "Travel that helps people, places, and the planet — powered by our Community Tourism model.",
      icon: "💚",
    },
    {
      title: "Book with all the confidence in the world",
      description:
        "No stress here. Flexible policies, guaranteed departures, and support whenever you need it.",
      icon: "📘",
    },
  ];
  return NextResponse.json(reasons);
};
