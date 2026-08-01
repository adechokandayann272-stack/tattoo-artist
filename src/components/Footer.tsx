export default function Footer() {
  return (
    <footer className="bg-stone-950 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo & tagline */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-6 bg-white" />
              <span className="text-sm font-bold tracking-[0.3em] uppercase text-white">
                Atelier
              </span>
            </div>
            <p className="text-sm text-stone-500 font-light leading-relaxed max-w-xs">
              Architecture contemporaine et design minimaliste depuis 1999.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-600 mb-6">
              Navigation
            </p>
            <nav className="space-y-3">
              {["Projets", "À propos", "Services", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link === "À propos" ? "apropos" : link.toLowerCase()}`}
                  className="block text-sm text-stone-400 hover:text-white transition-colors font-light"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-600 mb-6">
              Réseaux
            </p>
            <nav className="space-y-3">
              {["Instagram", "LinkedIn", "Pinterest", "Behance"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-sm text-stone-400 hover:text-white transition-colors font-light"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Hours */}
          <div className="md:col-span-3">
            <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-stone-600 mb-6">
              Horaires
            </p>
            <div className="space-y-3">
              <p className="text-sm text-stone-400 font-light">
                Lun — Ven : 9h — 19h
              </p>
              <p className="text-sm text-stone-400 font-light">
                Sam : Sur rendez-vous
              </p>
              <p className="text-sm text-stone-400 font-light">
                Dim : Fermé
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-600 font-light">
            © 2024 Atelier Architecture. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-stone-600 hover:text-stone-400 transition-colors font-light">
              Mentions légales
            </a>
            <a href="#" className="text-xs text-stone-600 hover:text-stone-400 transition-colors font-light">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
