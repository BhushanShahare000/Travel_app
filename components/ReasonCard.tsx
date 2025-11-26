"use client";

export default function ReasonCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-purple-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      <p className="text-sm text-gray-700">{description}</p>
    </div>
  );
}
