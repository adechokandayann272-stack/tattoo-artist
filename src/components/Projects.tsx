import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Villa Horizon",
    category: "Résidentiel",
    year: "2024",
    location: "Marseille, France",
    image:
      "https://images.pexels.com/photos/1816030/pexels-photo-1816030.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
  {
    id: 2,
    title: "Tour Lumière",
    category: "Commercial",
    year: "2023",
    location: "Lyon, France",
    image:
      "https://images.pexels.com/photos/11692835/pexels-photo-11692835.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
  {
    id: 3,
    title: "Espace Zen",
    category: "Culturel",
    year: "2024",
    location: "Paris, France",
    image:
      "https://images.pexels.com/photos/15153700/pexels-photo-15153700.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
  {
    id: 4,
    title: "Résidence Calme",
    category: "Résidentiel",
    year: "2023",
    location: "Bordeaux, France",
    image:
      "https://images.pexels.com/photos/4261617/pexels-photo-4261617.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
  {
    id: 5,
    title: "Centre Éclipse",
    category: "Commercial",
    year: "2024",
    location: "Nantes, France",
    image:
      "https://images.pexels.com/photos/32655937/pexels-photo-32655937.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
  {
    id: 6,
    title: "Galerie Blanche",
    category: "Culturel",
    year: "2023",
    location: "Toulouse, France",
    image:
      "https://images.pexels.com/photos/2191622/pexels-photo-2191622.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
];

const categories = ["Tous", "Résidentiel", "Commercial", "Culturel"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filteredProjects =
    activeCategory === "Tous"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projets" className="bg-white py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-4">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-stone-950 leading-[0.95]">
              Nos
              <br />
              Projets
            </h2>
          </div>

          {/* Filter */}
          <div className="flex gap-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-semibold tracking-[0.15em] uppercase transition-colors duration-300 pb-1 ${
                  activeCategory === cat
                    ? "text-stone-950 border-b-2 border-stone-950"
                    : "text-stone-400 hover:text-stone-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden cursor-pointer ${
                index === 0 ? "md:col-span-2 aspect-[21/9]" : "aspect-[4/3]"
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/60 transition-all duration-500 flex items-end">
                <div className="p-8 md:p-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-white/60 mb-2">
                    {project.category} — {project.year}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/70 mt-2 font-light">
                    {project.location}
                  </p>
                </div>
              </div>

              {/* Project number */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-6xl font-black text-white/10">
                  {String(project.id).padStart(2, "0")}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
