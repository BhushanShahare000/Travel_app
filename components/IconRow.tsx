export default function IconsRow() {
  const items = [
    "Building community and redefining travel since 1990.",
    "For every traveller. On every continent. Yup, even Antarctica.",
    "Uplifting communities everywhere we go. Period.",
  ];

  return (
    <div className="flex flex-col md:flex-row justify-center gap-2 mt-8 text-sm text-gray-700">
      {items.map((text, i) => (
        <div
          key={i}
          className="flex justify-around items-center text-center md:w-1/3"
        >
          <div className="text-3xl mb-2">🌍</div>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}
