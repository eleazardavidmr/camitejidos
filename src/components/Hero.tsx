import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

interface HeroProps {
  onCustomClick: () => void;
}

export default function Hero({ onCustomClick }: HeroProps) {
  const handleScrollToProducts = () => {
    const element = document.querySelector("#productos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 px-6 md:px-16 overflow-hidden bg-background">
      {/* Absolute floating decorative backgrounds */}
      <div className="absolute top-1/4 left-10 w-64 h-64 rounded-full bg-primary-container/20 blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-secondary-container/10 blur-3xl -z-10" />

      <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-container/40 text-on-primary-container text-xs font-semibold uppercase tracking-wider mb-6 w-fit border border-primary/10">
            <Sparkles className="w-3.5 h-3.5 text-secondary animate-bounce" />
            <span>Arte y dedicación en cada punto</span>
          </div>

          <h1 className="font-serif text-5xl md:text-6xl text-on-surface mb-6 leading-tight font-bold tracking-tight">
            Donde cada detalle está hecho a{" "}
            <span className="font-display font-normal text-secondary block mt-2 sm:inline sm:mt-0 italic hover:scale-105 transition-transform duration-300">
              mano con amor
            </span>
          </h1>

          <p className="font-sans text-lg text-on-surface-variant mb-10 max-w-lg leading-relaxed">
            Descubre el arte del crochet. Piezas únicas tejidas con paciencia,
            materiales premium y diseños personalizados para acompañar tus
            momentos especiales.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleScrollToProducts}
              className="group cursor-pointer bg-secondary text-on-secondary px-8 py-4 rounded-full font-sans text-base font-semibold shadow-md hover:bg-tertiary transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 text-center"
            >
              Ver productos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <button
              onClick={onCustomClick}
              className="cursor-pointer border-2 border-secondary text-secondary px-8 py-4 rounded-full font-sans text-base font-semibold hover:bg-secondary/10 transition-all duration-300 text-center active:scale-95"
            >
              Encargar personalizado
            </button>
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative flex justify-center items-center"
        >
          {/* Main frame circular layout */}
          <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-primary-container/20 flex items-center justify-center p-6 border-2 border-dashed border-primary/20">
            <img
              className="w-full h-full object-cover rounded-full shadow-2xl hover:scale-[1.02] transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkNCkbS8aVKLkDAIxa1_y3a_J9TBJfFycpFco-d0OMhXmSd4E7lkxK5yIauVQn5R382aeASRc3T03fKpomr10PgNELtQkMh6vYPsfknjN1NqdIYtY1cG9aKpOZA2IHqsH0kTfEet2ObvuBbSL_qSHVpLngIWJzoFSSjPAeewM6MKalbD_3DdQBjEZqlHYBrElKB64_HVcQa-xbgjY-A7isokx6AeEEWffX6fpxdKM5WMi15M5cjzL6f5KjPDC3hQMcFiUjQWOgsotP"
              alt="Bolas de hilaza en canasta rústica"
              referrerPolicy="no-referrer"
            />

            {/* Asymmetric floating yarn elements representing circular loops in crochet design */}
            <div className="absolute -top-4 -right-4 md:-top-8 md:-right-8 animate-float opacity-90 hidden sm:block">
              <svg
                fill="none"
                height="120"
                viewBox="0 0 100 100"
                width="120"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="#914754"
                  strokeDasharray="8 4"
                  strokeWidth="1.5"
                ></circle>
                <path
                  d="M50 5 C75 5 95 25 95 50 C95 75 75 95 50 95 C25 95 5 75 5 50 C5 25 25 5 50 5"
                  stroke="#914754"
                  strokeWidth="1"
                ></path>
                <circle
                  cx="50"
                  cy="50"
                  fill="#f2c4c4"
                  fillOpacity="0.25"
                  r="32"
                ></circle>
              </svg>
            </div>

            {/* Small decorative accent badge */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className="absolute -bottom-2 lg:bottom-4 left-0 w-24 h-24 bg-secondary-container/90 rounded-full flex items-center justify-center shadow-lg border border-white text-center p-1.5 hidden sm:flex"
            >
              <div className="text-[10px] uppercase tracking-wider font-semibold text-on-secondary-container flex flex-col justify-center items-center">
                <span>🌟 100%</span>
                <span>ORIGINAL</span>
                <span>CALI</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
