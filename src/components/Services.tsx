const services = [
  {
    number: "01",
    title: "Conception Architecturale",
    description:
      "Du concept initial aux plans détaillés, nous créons des designs uniques qui reflètent votre vision tout en respectant les contraintes techniques et environnementales.",
  },
  {
    number: "02",
    title: "Design d'Intérieur",
    description:
      "Nous concevons des espaces intérieurs qui allient esthétique et fonctionnalité, en sélectionnant avec soin chaque matériau, couleur et élément de mobilier.",
  },
  {
    number: "03",
    title: "Urbanisme & Paysage",
    description:
      "Nous pensons les espaces à grande échelle, intégrant architecture, urbanisme et paysagisme pour créer des environnements cohérents et durables.",
  },
  {
    number: "04",
    title: "Rénovation & Restauration",
    description:
      "Nous redonnons vie aux bâtiments existants en préservant leur caractère tout en les adaptant aux exigences contemporaines de confort et de performance.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-4">
          Expertise
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-stone-950 leading-[0.95] mb-20">
          Nos
          <br />
          Services
        </h2>

        {/* Services list */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <div
              key={service.number}
              className={`group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-12 ${
                index !== services.length - 1 ? "border-b border-stone-100" : ""
              } ${index === 0 ? "border-t border-stone-100" : ""} hover:bg-stone-50 transition-colors duration-300 px-4 -mx-4`}
            >
              {/* Number */}
              <div className="md:col-span-1">
                <span className="text-sm font-bold text-stone-300 tracking-wider">
                  {service.number}
                </span>
              </div>

              {/* Title */}
              <div className="md:col-span-4">
                <h3 className="text-xl md:text-2xl font-bold text-stone-950 uppercase tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <div className="md:col-span-6">
                <p className="text-base text-stone-500 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="md:col-span-1 flex items-center justify-end">
                <svg
                  className="w-5 h-5 text-stone-300 group-hover:text-stone-950 group-hover:translate-x-1 transition-all duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
