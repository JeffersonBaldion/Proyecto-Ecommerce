import React, { useState } from 'react';
import { Product } from '../types';
import { useAppDispatch } from '../store';
import { addToCart } from '../store/slices/cartSlice';
import { addToast } from '../store/slices/uiSlice';
import { starRatingRenderer } from './ProductReviews'; // We will define this helper
import { Star, ShoppingCart, Eye, Sparkles } from 'lucide-react';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onOpenDetails: (product: Product) => void;
}

export default function ProductCard({ product, onOpenDetails }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  // Default to first available color
  const defaultColor = product.color[0] || 'Varios';

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock === 0) {
      dispatch(addToast({ type: 'error', text: 'Este producto se encuentra agotado temporalmente.' }));
      return;
    }

    if (!selectedSize) {
      dispatch(addToast({ type: 'info', text: 'Por favor, selecciona un talle para añadir rápido.' }));
      return;
    }

    dispatch(addToCart({
      product,
      size: selectedSize,
      color: defaultColor,
      quantity: 1
    }));

    dispatch(addToast({
      type: 'success',
      text: `¡Agregado al carrito: ${product.name} (Talle ${selectedSize})!`
    }));
  };

  return (
    <div
      onClick={() => onOpenDetails(product)}
      className="group relative bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800/80 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Badges / Floating Info */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5 pointer-events-none">
        <span className="bg-neutral-900/80 backdrop-blur-md text-white text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full">
          {product.brand}
        </span>
        {product.featured && (
          <span className="bg-amber-500 text-white font-bold text-[9px] px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" />
            Destacado
          </span>
        )}
      </div>

      <div className="absolute top-4 right-4 z-10">
        <span className={`text-[10px] font-bold px-3 py-1 rounded-full shadow ${
          product.stock > 0 
            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' 
            : 'bg-rose-500/10 text-rose-500 dark:text-rose-400 border border-rose-500/20'
        }`}>
          {product.stock > 0 ? `${product.stock} un. en stock` : 'Agotado'}
        </span>
      </div>

      {/* Image container */}
      <div className="relative w-full aspect-square bg-neutral-50 dark:bg-neutral-950 overflow-hidden flex items-center justify-center p-6 select-none border-b border-neutral-100/50 dark:border-neutral-800/40">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500"
        />
        {/* Hover overlay with detail CTA */}
        <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <span className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5 transition-transform translate-y-3 group-hover:translate-y-0 duration-300">
            <Eye className="w-3.5 h-3.5" />
            Explorar Detalles
          </span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5 text-left">
          <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">
            {product.category}
          </span>
          <h4 className="text-sm font-bold text-neutral-800 dark:text-neutral-100 line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h4>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.round(product.rating) ? 'fill-current' : 'text-neutral-200 dark:text-neutral-800'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400">
              {product.rating} ({product.reviewsCount})
            </span>
          </div>
        </div>

        {/* Quick Size Select Grid (Interactive on Card) */}
        {product.stock > 0 && (
          <div className="mt-4 border-t border-b border-neutral-100/60 dark:border-neutral-800/40 py-2.5 text-left">
            <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-400 block mb-1.5">
              Talla rápida
            </span>
            <div className="flex flex-wrap gap-1">
              {product.sizes.slice(0, 5).map(size => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(selectedSize === size ? null : size);
                  }}
                  className={`w-7 h-7 text-[10px] font-bold rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                    selectedSize === size
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/10'
                      : 'bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-950 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800/40'
                  }`}
                >
                  {size}
                </button>
              ))}
              {product.sizes.length > 5 && (
                <span className="text-[10px] font-bold text-neutral-400 self-center pl-1">
                  +{product.sizes.length - 5}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Price and Cart Button */}
        <div className="flex items-center justify-between gap-4 mt-4 pt-1">
          <div>
            <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block leading-none">
              Precio unitario
            </span>
            <span className="text-base font-extrabold text-neutral-950 dark:text-white mt-1 block">
              ${product.price.toFixed(2)}
            </span>
          </div>

          {product.stock > 0 ? (
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`p-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all text-xs font-bold cursor-pointer ${
                selectedSize 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/10' 
                  : 'bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300'
              }`}
              title={selectedSize ? "Añadir talle seleccionado" : "Elige un talle para añadir rápido"}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Añadir</span>
            </button>
          ) : (
            <span className="text-xs font-bold text-neutral-400 dark:text-neutral-600 leading-none py-2">
              Sin stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
