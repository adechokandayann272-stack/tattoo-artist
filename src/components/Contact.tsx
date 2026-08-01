import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Merci pour votre message. Nous vous recontacterons sous 48h.");
    setFormData({ name: "", email: "", project: "", message: "" });
  };

  return (
    <section id="contact" className="bg-stone-950 py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-500 mb-4">
              Contact
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] mb-10">
              Parlons de
              <br />
              votre projet
            </h2>
            <p className="text-base text-stone-400 leading-relaxed font-light max-w-md mb-16">
              Chaque grand projet commence par une conversation. Partagez votre vision avec nous et
              ensemble, nous la transformerons en réalité architecturale.
            </p>

            {/* Contact info */}
            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-600 mb-2">
                  Adresse
                </p>
                <p className="text-sm text-stone-300 font-light leading-relaxed">
                  42 Rue de l'Architecture
                  <br />
                  75008 Paris, France
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-600 mb-2">
                  Email
                </p>
                <a
                  href="mailto:contact@atelier-archi.fr"
                  className="text-sm text-stone-300 font-light hover:text-white transition-colors"
                >
                  contact@atelier-archi.fr
                </a>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-600 mb-2">
                  Téléphone
                </p>
                <a
                  href="tel:+33142567890"
                  className="text-sm text-stone-300 font-light hover:text-white transition-colors"
                >
                  +33 1 42 56 78 90
                </a>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-500 mb-3">
                  Nom complet
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-stone-700 text-white text-sm font-light py-3 focus:outline-none focus:border-white transition-colors placeholder:text-stone-700"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-500 mb-3">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-stone-700 text-white text-sm font-light py-3 focus:outline-none focus:border-white transition-colors placeholder:text-stone-700"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-500 mb-3">
                  Type de projet
                </label>
                <select
                  name="project"
                  value={formData.project}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-stone-700 text-white text-sm font-light py-3 focus:outline-none focus:border-white transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-stone-950">
                    Sélectionner...
                  </option>
                  <option value="residential" className="bg-stone-950">
                    Résidentiel
                  </option>
                  <option value="commercial" className="bg-stone-950">
                    Commercial
                  </option>
                  <option value="cultural" className="bg-stone-950">
                    Culturel
                  </option>
                  <option value="renovation" className="bg-stone-950">
                    Rénovation
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-500 mb-3">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-stone-700 text-white text-sm font-light py-3 focus:outline-none focus:border-white transition-colors resize-none placeholder:text-stone-700"
                  placeholder="Décrivez votre projet..."
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-4 bg-white text-stone-950 px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-stone-100 transition-colors duration-300 mt-4"
              >
                Envoyer
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
