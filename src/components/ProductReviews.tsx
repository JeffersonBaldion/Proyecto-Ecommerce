import React, { useState } from 'react';
import { Product, Review } from '../types';
import { useAppSelector, useAppDispatch } from '../store';
import { setAuthModalOpen, setAuthModalTab, addToast } from '../store/slices/uiSlice';
import { Star, MessageSquarePlus, MessageSquare, ShieldAlert } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productsApi } from '../api/productsApi';

interface ProductReviewsProps {
  product: Product;
}

export function starRatingRenderer(rating: number) {
  return (
    <div className="flex text-amber-400 gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < Math.round(rating) ? 'fill-current' : 'text-neutral-200 dark:text-neutral-800'
          }`}
        />
      ))}
    </div>
  );
}

export default function ProductReviews({ product }: ProductReviewsProps) {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const { isAuthenticated, token, user } = useAppSelector(state => state.auth);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [formOpen, setFormOpen] = useState(false);

  // Mutation to add review
  const { mutate: submitReview, isPending } = useMutation({
    mutationFn: async (vars: { productId: string; rName: string; rRating: number; rComment: string }) => {
      return productsApi.addReview(
        vars.productId,
        { userName: vars.rName, rating: vars.rRating, comment: vars.rComment },
        token
      );
    },
    onSuccess: (updatedProduct) => {
      // Invalidate both 'products' list and 'product' detail cache!
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', product.id] });
      dispatch(addToast({ type: 'success', text: '¡Reseña publicada con éxito!' }));
      setComment('');
      setFormOpen(false);
    },
    onError: (err: any) => {
      dispatch(addToast({ type: 'error', text: err.message || 'Error al enviar reseña' }));
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      dispatch(addToast({ type: 'error', text: 'Por favor escribe un comentario para tu reseña.' }));
      return;
    }

    if (!user) {
      dispatch(addToast({ type: 'error', text: 'Sesión no iniciada' }));
      return;
    }

    submitReview({
      productId: product.id,
      rName: user.fullName,
      rRating: rating,
      rComment: comment,
    });
  };

  const openLoginForReview = () => {
    dispatch(setAuthModalTab('login'));
    dispatch(setAuthModalOpen(true));
  };

  // Review statistics summaries
  const totalReviews = product.reviews.length;
  const starCounts = [0, 0, 0, 0, 0]; // 1-5 stars indices
  product.reviews.forEach(r => {
    const starIndex = Math.min(Math.max(1, Math.round(r.rating)), 5) - 1;
    starCounts[starIndex]++;
  });

  return (
    <div className="space-y-6 text-left">
      <div className="flex items-center gap-2 pb-3 border-b border-neutral-100 dark:border-neutral-800">
        <MessageSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        <h4 className="text-base font-bold text-neutral-800 dark:text-neutral-100">
          Reseñas y Opiniones ({totalReviews})
        </h4>
      </div>

      {/* Review summary cards / bars */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-neutral-50 dark:bg-neutral-950 p-5 rounded-2xl border border-neutral-100 dark:border-neutral-800/40">
        <div className="md:col-span-4 flex flex-col items-center justify-center text-center pb-4 md:pb-0 md:border-r border-neutral-200/60 dark:border-neutral-800/60">
          <span className="text-4xl font-extrabold text-neutral-900 dark:text-white leading-none">
            {product.rating}
          </span>
          <div className="my-2">{starRatingRenderer(product.rating)}</div>
          <span className="text-xs text-neutral-400 dark:text-neutral-500 font-semibold uppercase tracking-wider">
            Calificación Promedio
          </span>
        </div>

        <div className="md:col-span-8 flex flex-col justify-center space-y-1.5">
          {Array.from({ length: 5 }).map((_, idx) => {
            const stars = 5 - idx;
            const count = starCounts[stars - 1];
            const percent = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                <span className="w-3 font-bold">{stars}</span>
                <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                <div className="flex-1 bg-neutral-200 dark:bg-neutral-800 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-400 h-full rounded-full"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="w-6 text-right font-bold">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create review button / Form controller */}
      {!formOpen ? (
        <button
          onClick={() => {
            if (isAuthenticated) {
              setFormOpen(true);
            } else {
              dispatch(addToast({ type: 'info', text: 'Por favor inicia sesión para escribir una reseña.' }));
              openLoginForReview();
            }
          }}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 dark:hover:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-xl transition-all cursor-pointer border border-indigo-200/40 dark:border-indigo-800/40"
        >
          <MessageSquarePlus className="w-4 h-4" />
          Escribir una valoración
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 p-5 rounded-2xl space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-neutral-150 dark:border-neutral-800">
            <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">Nueva Reseña</span>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="text-[10px] font-bold text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
            >
              Cancelar
            </button>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase text-neutral-400 mb-1.5">Puntuación</label>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 text-amber-400 focus:outline-none transition-transform active:scale-125 hover:scale-110 cursor-pointer"
                >
                  <Star className={`w-6 h-6 ${star <= rating ? 'fill-current' : 'text-neutral-200 dark:text-neutral-800'}`} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase text-neutral-400 mb-1.5">Comentario de compra</label>
            <textarea
              required
              rows={3}
              placeholder="¿Qué te pareció este calzado? Comparte talle, comodidad o durabilidad..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full text-xs p-3 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-white dark:bg-neutral-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {isPending ? (
              <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <span>Enviar Valoración Segura</span>
            )}
          </button>
        </form>
      )}

      {/* Review entries feed list */}
      <div className="space-y-4">
        {product.reviews.length === 0 ? (
          <div className="text-center py-6 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl">
            <p className="text-xs text-neutral-400 dark:text-neutral-500">Aún no hay opiniones de este par. ¡Sé el primero en calificarlo!</p>
          </div>
        ) : (
          product.reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-4 border border-neutral-100 dark:border-neutral-850 bg-white dark:bg-neutral-900 rounded-2xl shadow-sm space-y-2 text-left"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h5 className="text-xs font-bold text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
                    {rev.userName}
                    {/* Simulated verified buyer node */}
                    <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[8px] px-1.5 py-0.5 rounded-md font-extrabold uppercase tracking-widest leading-none">
                      Compra Verificada
                    </span>
                  </h5>
                  <span className="text-[10px] text-neutral-400 block mt-0.5">{rev.date}</span>
                </div>
                {starRatingRenderer(rev.rating)}
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {rev.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
