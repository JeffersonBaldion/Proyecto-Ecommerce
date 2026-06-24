import { useState, useEffect } from 'react';
import { Product } from '../types';
import { useAppDispatch } from '../store';
import { addToCart } from '../store/slices/cartSlice';
import { addToast } from '../store/slices/uiSlice';
import ProductReviews from './ProductReviews';
import { X, ShoppingCart, Plus, Minus, Lock, RotateCcw } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { productsApi } from '../api/productsApi';

interface ProductDetailsModalProps {
  productId: string;
  onClose: () => void;
}

export default function ProductDetailsModal({ productId, onClose }: ProductDetailsModalProps) {
  const dispatch = useAppDispatch();

  // Fetch product detail using React Query! Ensures proper caching and reactivity.
  const { data: product, isLoading, error } = useQuery<Product | null>({
    queryKey: ['product', productId],
    queryFn: () => productsApi.getProductById(productId),
    staleTime: 30000, // 30s cache freshness
  });

  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  // Initialize selected parameters once data settles
  useEffect(() => {
    if (product) {
      if (product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      if (product.color.length > 0) {
        setSelectedColor(product.color[0]);
      }
      setQuantity(1);
    }
  }, [product]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="fixed inset-0 bg-neutral-950/40 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-4xl w-full p-12 text-center flex flex-col justify-center items-center h-[500px]">
          <span className="w-10 h-10 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin mb-4" />
          <p className="text-sm font-semibold text-neutral-500">Cargando detalles técnicos del calzado...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="fixed inset-0 bg-neutral-950/40 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-white dark:bg-neutral-900 border border-neutral-150 rounded-3xl shadow-2xl max-w-md w-full p-8 text-center space-y-4">
          <p className="text-sm font-semibold text-rose-500">No pudimos encontrar la información del calzado.</p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
          >
            Cerrar Ventana
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.stock === 0) {
      dispatch(addToast({ type: 'error', text: 'Zapatilla agotada.' }));
      return;
    }

    if (!selectedSize) {
      dispatch(addToast({ type: 'info', text: 'Selecciona una talla primero.' }));
      return;
    }

    if (!selectedColor) {
      dispatch(addToast({ type: 'info', text: 'Selecciona un color primero.' }));
      return;
    }

    dispatch(addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
    }));

    dispatch(addToast({
      type: 'success',
      text: `¡Agregado al carrito: ${product.name} (Talle: ${selectedSize}, Color: ${selectedColor})!`
    }));
  };

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Card content wrapper */}
      <div className="relative bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden max-h-[90vh] flex flex-col z-10 text-neutral-900 dark:text-neutral-150">
        
        {/* Absolute dismiss button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
        </button>

        {/* Scrollable content container */}
        <div className="overflow-y-auto p-6 md:p-10 space-y-8 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            
            {/* LEFT SIDE: Image display */}
            <div className="md:col-span-5 flex flex-col justify-start">
              <div className="relative w-full aspect-square bg-neutral-50 dark:bg-neutral-950/50 hover:bg-neutral-100/45 rounded-2xl flex items-center justify-center p-6 border border-neutral-100/50 dark:border-neutral-850 select-none">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full object-contain transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Badges and tags */}
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                <span className="text-[10px] font-bold bg-neutral-100 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 px-3 py-1.5 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40">
                  🧬 Amortiguación Dual
                </span>
                <span className="text-[10px] font-bold bg-neutral-100 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 px-3 py-1.5 rounded-xl border border-neutral-200/40 dark:border-neutral-800/40">
                  👣 Plantilla Ergocore
                </span>
              </div>
            </div>

            {/* RIGHT SIDE: Information, choices and CTA */}
            <div className="md:col-span-7 flex flex-col gap-6 text-left">
              <div className="space-y-1.5">
                <span className="bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full inline-block">
                  {product.brand} • {product.category}
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold text-neutral-900 dark:text-white leading-tight">
                  {product.name}
                </h3>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-black text-neutral-950 dark:text-white">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    product.stock > 0 
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                      : 'bg-rose-500/10 text-rose-500 dark:text-rose-450'
                  }`}>
                    {product.stock > 0 ? `En Stock: ${product.stock} unidades` : 'Agotado'}
                  </span>
                </div>
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed border-b border-neutral-100 dark:border-neutral-800/60 pb-5">
                {product.description}
              </p>

              {product.stock > 0 ? (
                <div className="space-y-5">
                  {/* Color Picker */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">
                      Color Disponible
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {product.color.map((col) => (
                        <button
                          key={col}
                          type="button"
                          onClick={() => setSelectedColor(col)}
                          className={`px-3 py-2 text-xs font-bold rounded-xl transition-all border cursor-pointer ${
                            selectedColor === col
                              ? 'bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 border-neutral-950 dark:border-white shadow-md shadow-neutral-950/10'
                              : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-700 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800/60'
                          }`}
                        >
                          {col}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size Picker */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">
                      Selecciona Talle (EU)
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`w-10 h-10 text-xs font-bold rounded-xl transition-all border flex items-center justify-center cursor-pointer ${
                            selectedSize === sz
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/10'
                              : 'bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-450 border-neutral-200 dark:border-neutral-800/60 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity selector and main add CTA */}
                  <div className="flex items-center gap-4 pt-2">
                    <div className="space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-widest text-neutral-400 leading-none">
                        Cantidad
                      </span>
                      <div className="flex items-center gap-2 mt-2 bg-neutral-100 dark:bg-neutral-950/65 border border-neutral-200/50 dark:border-neutral-800/40 p-1.5 rounded-xl">
                        <button
                          type="button"
                          disabled={quantity === 1}
                          onClick={() => setQuantity(q => Math.max(1, q - 1))}
                          className="p-1 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold px-3 text-neutral-800 dark:text-white select-none">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          disabled={quantity >= product.stock}
                          onClick={() => setQuantity(q => q + 1)}
                          className="p-1 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 disabled:opacity-40 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex-1 mt-auto">
                      <button
                        onClick={handleAddToCart}
                        className="w-full py-4.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-xs shadow-lg shadow-indigo-600/20 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Añadir al Carrito de Compras
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl text-rose-500 text-center font-bold text-xs flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping" />
                  Este modelo se encuentra agotado momentáneamente.
                </div>
              )}

              {/* Guarantees info footer */}
              <div className="grid grid-cols-2 gap-3 mt-2 border-t border-neutral-100 dark:border-neutral-800/60 pt-4 text-[11px] text-neutral-400 dark:text-neutral-500">
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Devolución gratuita por 30 días</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Garantía oficial y autenticidad</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-neutral-100 dark:border-neutral-800/80">
            {/* Interactive Reviews Component */}
            <ProductReviews product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
