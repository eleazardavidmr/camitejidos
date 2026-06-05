import { useState, FormEvent } from 'react';
import { Star, ShieldCheck, Heart, User, CheckCircle2 } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data';
import { Review } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRating, setReviewerRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewerComment, setReviewerComment] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const colors = [
    'bg-rose-100 text-rose-700',
    'bg-amber-100 text-amber-700',
    'bg-pink-100 text-pink-700',
    'bg-emerald-100 text-emerald-700',
    'bg-purple-100 text-purple-700'
  ];

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) return;

    const newReview: Review = {
      id: Date.now().toString(),
      name: reviewerName.trim(),
      rating: reviewerRating,
      comment: reviewerComment.trim(),
      date: 'Hace un momento',
      avatarColor: colors[Math.floor(Math.random() * colors.length)],
      isVerified: true
    };

    setReviews([newReview, ...reviews]);
    setReviewerName('');
    setReviewerRating(5);
    setReviewerComment('');
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
    setShowForm(false);
  };

  return (
    <section className="py-24 px-6 md:px-16 overflow-hidden bg-background" id="resenas">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl text-on-surface mb-2 font-bold"
          >
            Lo que dicen nuestras clientes
          </motion.h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mt-4 mb-4" />
          <p className="font-sans text-xs text-on-surface-variant font-medium max-w-sm mx-auto mb-6">
            Opiniones de amantes del tejido que han confiado sus regalos y prendas a Cami Tejidos.
          </p>

          <button
            onClick={() => setShowForm(!showForm)}
            className="cursor-pointer border-2 border-secondary hover:bg-secondary text-secondary hover:text-on-secondary px-5 py-2.5 rounded-full font-sans text-xs font-bold transition-all duration-300 transform active:scale-95"
          >
            {showForm ? 'Cerrar ventana' : '✍ Dejar una reseña'}
          </button>
        </div>

        {/* Dynamic Interactive review form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-xl mx-auto mb-12 bg-white rounded-3xl p-6 border border-outline-variant/50 shadow-md overflow-hidden"
            >
              <h4 className="font-serif text-lg font-bold text-on-surface mb-4">
                Cuéntanos tu experiencia
              </h4>
              
              <form onSubmit={handleReviewSubmit} className="space-y-4 font-sans text-xs">
                {/* Rating selection (Interactive stars) */}
                <div>
                  <span className="text-xs font-bold text-on-surface block mb-2 select-none">Calificación</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewerRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 focus:outline-none cursor-pointer transition-transform duration-100 hover:scale-125"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            (hoverRating || reviewerRating) >= star
                              ? 'text-yellow-500 fill-yellow-500'
                              : 'text-neutral-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="text-xs font-bold text-on-surface block mb-2">Tu Nombre</label>
                  <input
                    type="text"
                    required
                    maxLength={35}
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="Ej. Camila M."
                    className="w-full bg-surface-container-low border border-outline-variant/60 p-2.5 rounded-xl text-xs text-on-surface focus:outline-none focus:border-secondary"
                  />
                </div>

                {/* Comment */}
                <div>
                  <label className="text-xs font-bold text-on-surface block mb-2">Comentario / Reseña o Detalle</label>
                  <textarea
                    required
                    maxLength={250}
                    value={reviewerComment}
                    onChange={(e) => setReviewerComment(e.target.value)}
                    placeholder="¿Cómo te pareció la calidad del tejido? ¿Qué opinó tu persona favorita de su detalle?"
                    rows={3}
                    className="w-full bg-surface-container-low border border-outline-variant/60 p-2.5 rounded-xl text-xs text-on-surface focus:outline-none focus:border-secondary resize-none"
                  />
                  <div className="text-right text-[10px] text-outline mt-1 font-mono">
                    {reviewerComment.length}/250 caracteres
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-on-surface-variant font-bold hover:underline px-4 py-2 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="bg-secondary hover:bg-tertiary text-on-secondary py-2 px-5 rounded-full font-bold transition-all transform active:scale-95 cursor-pointer shadow-sm"
                  >
                    Publicar reseña
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Successful submissions popup alert */}
        <AnimatePresence>
          {submitSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-xl mx-auto mb-8 bg-green-50 border border-green-200 rounded-2xl p-4 flex gap-3 text-xs items-center select-none"
            >
              <CheckCircle2 className="w-5 h-5 text-green-700 flex-shrink-0" />
              <div>
                <strong className="text-green-800 block">¡Muchísimas gracias por tu reseña!</strong>
                <span className="text-green-700 block mt-0.5">
                  Tu opinión ya fue añadida arriba de la lista. Nos motiva mucho para seguir tejiendo con amor.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid listing reviews */}
        <div className="grid md:grid-cols-3 gap-8 items-start">
          <AnimatePresence mode="popLayout" initial={false}>
            {reviews.map((rev) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={rev.id}
                className="bg-white p-8 rounded-3xl shadow-sm border border-outline-variant/30 relative overflow-hidden flex flex-col justify-between h-full"
              >
                {/* Visual quote accent background */}
                <div className="absolute top-2 left-4 text-secondary/10 text-8xl font-serif pointer-events-none select-none">
                  “
                </div>

                <div className="relative">
                  {/* Glowing starts */}
                  <div className="flex gap-1.5 text-secondary mb-4">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`w-3.5 h-3.5 ${
                          idx < rev.rating ? 'text-secondary fill-secondary' : 'text-neutral-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-on-surface-variant font-sans text-xs italic leading-relaxed mb-6 block relative">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Reviewer signature */}
                <div className="flex items-center gap-3.5 pt-4 border-t border-outline-variant/20">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${rev.avatarColor}`}>
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <span className="font-bold font-serif text-sm text-on-surface flex items-center gap-1">
                      {rev.name}
                      {rev.isVerified && (
                        <ShieldCheck className="w-3.5 h-3.5 text-secondary fill-secondary/10" title="Compra verificada" />
                      )}
                    </span>
                    <span className="text-[10px] text-outline font-medium tracking-wide font-sans">{rev.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
