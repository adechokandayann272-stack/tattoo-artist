export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-white overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/9458996/pexels-photo-9458996.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000"
          alt="Architecture moderne"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Small tagline */}
          <p className="text-xs font-semibold tracking-[0.4em] uppercase text-stone-400 mb-8">
            Architecture & Design
          </p>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black uppercase leading-[0.9] tracking-tight text-stone-950">
            Créer
            <br />
            <span className="text-stone-300">l'espace</span>
            <br />
            de demain
          </h1>

          {/* Subtitle */}
          <p className="mt-10 text-base md:text-lg text-stone-500 max-w-md leading-relaxed font-light">
            Des espaces architecturaux qui allient minimalisme, fonctionnalité et beauté intemporelle.
          </p>

          {/* CTA */}
          <div className="mt-12 flex flex-wrap gap-6 items-center">
            <a
              href="#projets"
              className="group inline-flex items-center gap-4 bg-stone-950 text-white px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-stone-800 transition-colors duration-300"
            >
              Découvrir nos projets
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
            <a
              href="#contact"
              className="text-xs font-bold tracking-[0.2em] uppercase text-stone-500 hover:text-stone-950 transition-colors duration-300 border-b border-stone-300 pb-1"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce">
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-400">
          Scroll
        </span>
        <div className="w-px h-10 bg-stone-300" />
      </div>
    </section>
  );
}
