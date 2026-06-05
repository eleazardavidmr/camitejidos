import { Heart, Instagram, MessageSquare } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-inverse-surface py-16 px-6 md:px-16 text-inverse-on-surface border-t border-white/5 font-sans select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        
        {/* Left column brand details */}
        <div className="text-center md:text-left space-y-3 max-w-xs">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <Heart className="w-5 h-5 text-secondary-container fill-secondary-container" />
            <span className="font-display text-3xl text-secondary-container">Cami Tejidos</span>
          </div>
          <p className="text-outline-variant text-[11px] leading-relaxed">
            © {currentYear} Cami Tejidos. Obras únicas tejidas con paciencia, dedicación y todo nuestro amor en cada punto. Hecho en Colombia para brillar.
          </p>
        </div>

        {/* Center menu */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-xs font-semibold text-outline-variant">
          <button onClick={() => handleScrollToSection('#navbar')} className="hover:text-secondary-container cursor-pointer transition-colors">Inicio</button>
          <button onClick={() => handleScrollToSection('#productos')} className="hover:text-secondary-container cursor-pointer transition-colors">Catálogo</button>
          <button onClick={() => handleScrollToSection('#como-funciona')} className="hover:text-secondary-container cursor-pointer transition-colors">¿Cómo funciona?</button>
          <button onClick={() => handleScrollToSection('#personalizar')} className="hover:text-secondary-container cursor-pointer transition-colors">Diseñador 3D</button>
          <button onClick={() => handleScrollToSection('#resenas')} className="hover:text-secondary-container cursor-pointer transition-colors">Reseñas</button>
        </div>

        {/* Right column social connectors */}
        <div className="flex flex-col items-center md:items-end gap-3 text-xs font-semibold text-outline-variant">
          <div className="flex gap-4">
            <a
              href="https://wa.me/573000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-secondary text-inverse-on-surface hover:text-white transition-all transform active:scale-95 cursor-pointer"
              title="Chat de WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com/camitejidos"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-secondary text-inverse-on-surface hover:text-white transition-all transform active:scale-95 cursor-pointer"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
          <span className="text-[10px] text-outline-variant/60">
            Bogotá, Colombia • WhatsApp: +57 300 000 0000
          </span>
        </div>

      </div>
    </footer>
  );
}
