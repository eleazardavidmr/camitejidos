import { useState, useEffect, FormEvent } from 'react';
import { Product } from '../types';
import { MessageSquare, Heart, ShieldAlert, BadgeInfo, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderModalProps {
  product: Product | null;
  chosenOptions?: { size?: string; color?: string; price?: number };
  onClose: () => void;
}

export default function OrderModal({ product, chosenOptions, onClose }: OrderModalProps) {
  const [userName, setUserName] = useState('');
  const [customRequest, setCustomRequest] = useState('');
  const [sizePreference, setSizePreference] = useState('');
  const [colorPreference, setColorPreference] = useState('');

  useEffect(() => {
    if (product) {
      setSizePreference(chosenOptions?.size || product.sizeOptions?.[0] || 'Estándar');
      setColorPreference(chosenOptions?.color || product.colorOptions?.[0]?.name || 'Base original');
      setCustomRequest('');
      setUserName('');
    }
  }, [product, chosenOptions]);

  if (!product) return null;

  const currentPrice = chosenOptions?.price || product.price;

  const handleWhatsAppRedirect = (e: FormEvent) => {
    e.preventDefault();
    
    const textPayload = `Hola Cami! Me encanta tu trabajo de crochet. Me gustaría hacer un pedido Web:
------------------------------
🧸 *Producto:* ${product.name}
📏 *Tamaño:* ${sizePreference}
🎨 *Color:* ${colorPreference}
👤 *Nombre:* ${userName.trim() || 'Cliente interesado/a'}
📝 *Detalles/Modificaciones:* ${customRequest.trim() || 'Sin cambios en la base'}
💰 *Valor sugerido:* $${currentPrice.toLocaleString('es-CO')} COP
------------------------------
¿Me confirmas disponibilidad y los datos para realizar la transferencia del anticipo? ¡Muchas gracias!`;

    const whatsappLink = `https://wa.me/573000000000?text=${encodeURIComponent(textPayload)}`;
    window.open(whatsappLink, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-on-surface/60 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal panel body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 relative z-10 shadow-2xl border border-outline-variant/50 max-h-[92vh] overflow-y-auto"
        >
          {/* Close mark */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-on-surface/50 hover:text-secondary rounded-full p-1 border border-outline-variant/30 hover:border-secondary transition-colors cursor-pointer select-none font-bold"
          >
            ✖
          </button>

          <div className="text-center mb-6">
            <Heart className="w-8 h-8 text-secondary fill-secondary/10 mx-auto animate-pulse mb-3" />
            <h3 className="font-serif text-xl font-bold text-on-surface leading-tight">Coordinar tu pedido</h3>
            <span className="font-sans text-[11px] text-on-surface-variant font-medium block mt-1">Conecta con Cami por WhatsApp para agendar tu tejido</span>
          </div>

          <div className="bg-surface-container-low p-4 rounded-2xl mb-6 flex gap-3.5 border border-outline-variant/20">
            <img
              src={product.image}
              alt={product.name}
              className="w-14 h-14 object-cover rounded-xl shadow-sm flex-shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="truncate text-left flex flex-col justify-center">
              <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">{product.category}</span>
              <strong className="text-xs font-serif text-on-surface block mt-0.5 truncate">{product.name}</strong>
              <span className="text-[13px] font-bold text-secondary mt-0.5 block">
                ${currentPrice.toLocaleString('es-CO')} COP
              </span>
            </div>
          </div>

          <form onSubmit={handleWhatsAppRedirect} className="space-y-4 text-left font-sans text-xs">
            {/* User name input */}
            <div>
              <label className="text-xs font-bold text-on-surface block mb-1.5">Tu Nombre completo</label>
              <input
                type="text"
                required
                maxLength={40}
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Ej. Laura Gómez"
                className="w-full bg-surface-container-low border border-outline-variant/60 p-2.5 rounded-xl text-xs text-on-surface focus:outline-none focus:border-secondary"
              />
            </div>

            {/* Custom Sizing override selector */}
            {product.sizeOptions && product.sizeOptions.length > 1 && (
              <div>
                <label className="text-xs font-bold text-on-surface block mb-1.5">Tamaño de preferencia</label>
                <select
                  value={sizePreference}
                  onChange={(e) => setSizePreference(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/60 p-2.5 rounded-xl text-xs text-on-surface focus:outline-none focus:border-secondary"
                >
                  {product.sizeOptions.map((sz) => (
                    <option key={sz} value={sz}>{sz}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Custom colors override selector */}
            {product.colorOptions && product.colorOptions.length > 0 && (
              <div>
                <label className="text-xs font-bold text-on-surface block mb-1.5">Opción de color</label>
                <select
                  value={colorPreference}
                  onChange={(e) => setColorPreference(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/60 p-2.5 rounded-xl text-xs text-on-surface focus:outline-none focus:border-secondary"
                >
                  {product.colorOptions.map((co) => (
                    <option key={co.name} value={co.name}>{co.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* General Customization text notes */}
            <div>
              <label className="text-xs font-bold text-on-surface block mb-1.5 flex items-center justify-between">
                <span>¿Deseas colores diferentes u otra adición?</span>
                <span className="text-[10px] text-outline font-normal">Opcional</span>
              </label>
              <textarea
                value={customRequest}
                onChange={(e) => setCustomRequest(e.target.value)}
                placeholder="Ej. 'Me gustaría tejer las rosas en color lila pastel en vez de durazno clásico...'"
                rows={2}
                maxLength={120}
                className="w-full bg-surface-container-low border border-outline-variant/60 p-2.5 rounded-xl text-xs text-on-surface focus:outline-none focus:border-secondary resize-none"
              />
            </div>

            {/* Disclaimer block */}
            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl flex gap-2.5 mt-4 text-[10px] leading-relaxed">
              <BadgeInfo className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Importante:</strong> Al dar click abajo te redirigiremos a WhatsApp con tu cotización estructurada para que podamos concretar la dirección y acordar las condiciones de envío en Colombia.
              </span>
            </div>

            {/* Confirm button */}
            <div className="pt-4 flex flex-col gap-2">
              <button
                type="submit"
                className="w-full bg-secondary hover:bg-tertiary text-on-secondary py-3 rounded-full text-center font-bold flex items-center justify-center gap-2 transition-all shadow-md transform active:scale-95 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" /> Ir a WhatsApp para agendar
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full text-outline hover:text-secondary py-2 text-center underline cursor-pointer"
              >
                Volver al catálogo
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
