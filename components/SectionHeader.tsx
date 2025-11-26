export default function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className=" text-left mb-10">
      <h4 className="text-purple-600 text-2xl font-semibold">{label}</h4>
      <h2 className="text-4xl font-bold text-purple-900 mt-1">{title}</h2>
    </div>
  );
}
