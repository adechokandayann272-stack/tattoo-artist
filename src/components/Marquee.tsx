export default function Marquee() {
  const words = [
    "Architecture",
    "•",
    "Design",
    "•",
    "Minimalisme",
    "•",
    "Innovation",
    "•",
    "Espace",
    "•",
    "Lumière",
    "•",
    "Matériaux",
    "•",
    "Durabilité",
    "•",
  ];

  return (
    <div className="bg-stone-950 py-6 overflow-hidden">
      <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 mr-8">
            {words.map((word, j) => (
              <span
                key={j}
                className={`text-sm font-bold tracking-[0.2em] uppercase ${
                  word === "•" ? "text-stone-600 text-lg" : "text-stone-400"
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
