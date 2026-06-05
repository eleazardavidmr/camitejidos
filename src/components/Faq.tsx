import { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { FAQS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 px-6 md:px-16 bg-surface-container-low" id="faq">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl text-on-surface mb-2 font-bold"
          >
            Preguntas Frecuentes
          </motion.h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mt-4" />
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-outline-variant/30 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Header Button */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-serif text-sm font-bold text-on-surface hover:text-secondary focus:outline-none cursor-pointer select-none"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4 text-on-surface-variant" />
                  </motion.div>
                </button>

                {/* Animated Accordion Expander */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 font-sans text-xs text-on-surface-variant leading-relaxed border-t border-outline-variant/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Floating cozy help tip */}
        <div className="mt-12 bg-white/70 border border-secondary-container rounded-3xl p-6 flex gap-4 text-xs items-center max-w-3xl mx-auto">
          <div className="w-10 h-10 rounded-full bg-secondary-container/20 text-secondary flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 fill-secondary/10" />
          </div>
          <div className="font-sans leading-relaxed text-on-surface-variant">
            <strong>¿Tienes otra duda o una idea completamente diferente?</strong> No te preocupes en absoluto. Escríbenos por Instagram o usa el diseñador web interactivo avanzado de arriba para mandarme un mensaje directo de WhatsApp. ¡Tejemos cualquier patrón soñado!
          </div>
        </div>
      </div>
    </section>
  );
}
