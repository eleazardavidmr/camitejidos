import { motion } from 'motion/react';
import { PenTool, Palette, Heart, Package } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '1',
      icon: <PenTool className="w-8 h-8 text-secondary" />,
      title: '1. Escríbenos',
      desc: 'Contáctanos por WhatsApp o Instagram con tu idea o boceto de referencia.',
    },
    {
      num: '2',
      icon: <Palette className="w-8 h-8 text-secondary" />,
      title: '2. Elegimos juntos',
      desc: 'Definimos colores, tamaños, tipos de hilaza y detalles personalizados.',
    },
    {
      num: '3',
      icon: <Heart className="w-8 h-8 text-secondary" style={{ fill: 'rgba(145, 71, 84, 0.1)' }} />,
      title: '3. Lo tejemos',
      desc: 'Ponemos todo nuestro amor, dedicación técnica y paciencia en cada punto.',
    },
    {
      num: '4',
      icon: <Package className="w-8 h-8 text-secondary" />,
      title: '4. Lo recibes',
      desc: 'Enviamos tu pedido protegido hasta la puerta de tu hogar en Colombia.',
    },
  ];

  return (
    <section className="py-24 px-6 md:px-16 bg-surface-container" id="como-funciona">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl text-on-surface mb-4 font-bold"
          >
            ¿Cómo tener tu Cami Tejido?
          </motion.h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15, ease: 'easeOut' }}
              className="group bg-white/70 backdrop-blur-sm p-8 rounded-3xl border border-outline-variant/30 shadow-sm text-center hover:shadow-md hover:bg-white transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative step index marker background */}
              <div className="absolute right-4 top-2 text-8xl font-serif text-neutral-100 font-bold -z-10 select-none group-hover:text-primary-container/10 transition-colors pointer-events-none">
                {step.num}
              </div>

              <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                {step.icon}
              </div>
              
              <h4 className="font-serif text-lg font-bold text-on-surface mb-3 tracking-tight">
                {step.title}
              </h4>
              <p className="text-on-surface-variant text-xs leading-relaxed font-sans font-medium">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
