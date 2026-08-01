const stats = [
  { number: "150+", label: "Projets réalisés" },
  { number: "25", label: "Années d'expérience" },
  { number: "12", label: "Prix d'architecture" },
  { number: "40+", label: "Collaborateurs" },
];

export default function About() {
  return (
    <section id="apropos" className="bg-stone-50 py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-4">
          À propos
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-stone-950 leading-[0.95] mb-16">
          Notre
          <br />
          Philosophie
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Text */}
          <div className="space-y-8">
            <p className="text-lg md:text-xl text-stone-600 leading-relaxed font-light">
              Chez <span className="font-bold text-stone-950">Atelier</span>, nous croyons que
              l'architecture est l'art de sculpter la lumière et l'espace. Chaque projet est une
              conversation entre la forme et la fonction, entre le rêve et la réalité.
            </p>
            <p className="text-base text-stone-500 leading-relaxed font-light">
              Fondé en 1999, notre cabinet réunit des architectes, designers et ingénieurs passionnés
              par la création d'espaces qui inspirent et transforment. Notre approche minimaliste
              privilégie les lignes épurées, les matériaux nobles et une harmonie parfaite avec
              l'environnement.
            </p>
            <p className="text-base text-stone-500 leading-relaxed font-light">
              Nous concevons des bâtiments qui racontent une histoire — votre histoire. Du premier
              croquis à la livraison finale, nous accompagnons chaque projet avec rigueur,
              créativité et une attention méticuleuse aux détails.
            </p>

            <div className="pt-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase text-stone-950 border-b-2 border-stone-950 pb-2 hover:text-stone-600 hover:border-stone-600 transition-colors duration-300"
              >
                En savoir plus
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/9618107/pexels-photo-9618107.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
                alt="Architecte au travail"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-stone-200 -z-10" />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 pt-16 border-t border-stone-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="text-4xl md:text-5xl font-black text-stone-950 tracking-tight">
                  {stat.number}
                </p>
                <p className="text-xs font-semibold tracking-[0.15em] uppercase text-stone-400 mt-3">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
