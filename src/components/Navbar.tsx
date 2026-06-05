import { useState } from 'react';
import { Menu, X, Heart, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onCustomClick: () => void;
}

export default function Navbar({ onCustomClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Productos', href: '#productos' },
    { name: '¿Cómo funciona?', href: '#como-funciona' },
    { name: 'Diseñador 3D', href: '#personalizar' },
    { name: 'Reseñas', href: '#resenas' },
    { name: 'Dudas', href: '#faq' },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav id="navbar" className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-16 py-4 glass border-b border-outline-variant/30 shadow-sm">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Heart className="w-6 h-6 text-secondary fill-secondary animate-pulse" />
          <span className="font-display text-3xl text-secondary select-none">Cami Tejidos</span>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.href)}
              className="font-sans text-sm font-medium text-on-surface-variant hover:text-secondary cursor-pointer transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-secondary transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onCustomClick}
            className="cursor-pointer bg-secondary text-on-secondary px-6 py-2.5 rounded-full font-sans text-sm font-semibold shadow-sm hover:bg-tertiary transition-all duration-300 transform active:scale-95"
          >
            Pedir ahora
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-on-surface hover:text-secondary p-1 focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed top-[69px] left-0 w-full z-40 bg-background/95 backdrop-blur-md border-b border-outline-variant py-6 px-6 shadow-lg flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className="w-full text-left font-sans text-base font-semibold text-on-surface-variant hover:text-secondary py-2 cursor-pointer transition-colors"
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                setIsOpen(false);
                onCustomClick();
              }}
              className="cursor-pointer bg-secondary text-on-secondary w-full py-3 rounded-full font-sans text-sm font-semibold text-center hover:bg-tertiary transition-all mt-2"
            >
              Pedir ahora
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
