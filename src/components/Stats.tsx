import { Scissors, Heart, Infinity as InfinityIcon, Truck } from 'lucide-react';

export default function Stats() {
  const statsList = [
    {
      icon: <Scissors className="w-6 h-6 text-secondary-container" />,
      label: '100% Hecho a mano',
    },
    {
      icon: <Heart className="w-6 h-6 text-secondary-container fill-secondary-container" />,
      label: '+50 Clientes felices',
    },
    {
      icon: <InfinityIcon className="w-6 h-6 text-secondary-container" />,
      label: 'Amor en cada pieza',
    },
    {
      icon: <Truck className="w-6 h-6 text-secondary-container" />,
      label: '⚡ Envíos disponibles',
    },
  ];

  return (
    <section className="bg-inverse-surface py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {statsList.map((stat, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center p-4 rounded-2xl hover:bg-white/5 transition-colors duration-300 group"
          >
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
              {stat.icon}
            </div>
            <span className="font-sans text-sm font-semibold text-inverse-on-surface text-center">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
