import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { setCartOpen, addToast } from '../store/slices/uiSlice';
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Percent } from 'lucide-react';

interface CartDrawerProps {
  onOpenCheckout: () => void;
}

export default function CartDrawer({ onOpenCheckout }: CartDrawerProps) {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector(state => state.ui.cartOpen);
  const cartItems = useAppSelector(state => state.cart.items);

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = promoCode.trim().toUpperCase();
    if (cleanCode === 'SOLEVIP') {
      setDiscountPercent(15);
      dispatch(addToast({ type: 'success', text: '¡Cupón SOLEVIP aplicado! Descuento del 15% activo.' }));
    } else if (cleanCode) {
      dispatch(addToast({ type: 'error', text: 'El cupón ingresado no existe.' }));
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();
  const discountAmount = (subtotal * discountPercent) / 100;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      dispatch(addToast({ type: 'error', text: 'El carrito está vacío' }));
      return;
    }
    // Close cart drawer & open payment gateway
    dispatch(setCartOpen(false));
    onOpenCheckout();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => dispatch(setCartOpen(false))}
          />

          {/* Drawer container aligning items on the right side */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-white dark:bg-neutral-900 shadow-2xl flex flex-col h-full border-l border-neutral-100 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-base font-extrabold tracking-tight">Mi Carrito de Compras</h3>
                </div>
                <button
                  onClick={() => dispatch(setCartOpen(false))}
                  className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-neutral-500" />
                </button>
              </div>

              {/* Drawer Body - Items collection or empty indicator */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-4">
                    <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-950 rounded-full flex items-center justify-center mb-4 border border-dashed border-neutral-350 dark:border-neutral-800">
                      <ShoppingBag className="w-6 h-6 text-neutral-400" />
                    </div>
                    <p className="text-sm font-bold text-neutral-850 dark:text-neutral-200">El carrito de compras está vacío</p>
                    <p className="text-xs text-neutral-400 mt-1 max-w-[240px]">Agrega tus zapatillas deportivas favoritas desde nuestro catálogo.</p>
                    <button
                      onClick={() => dispatch(setCartOpen(false))}
                      className="mt-5 py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow cursor-pointer"
                    >
                      Volver a la Tienda
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 p-4 border border-neutral-100 dark:border-neutral-850 bg-white dark:bg-neutral-900 rounded-2xl shadow-sm hover:shadow relative select-none"
                      >
                        <button
                          onClick={() => {
                            dispatch(removeFromCart(item.id));
                            dispatch(addToast({ type: 'info', text: 'Zapatilla eliminada del carrito' }));
                          }}
                          className="absolute top-4 right-4 p-1 text-neutral-400 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        {/* Item image */}
                        <div className="w-20 h-20 bg-neutral-50 dark:bg-neutral-950/80 rounded-xl flex items-center justify-center p-2 border border-neutral-100/50 dark:border-neutral-850 shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>

                        {/* Item specs controls */}
                        <div className="flex-1 flex flex-col justify-between text-left pr-4">
                          <div className="space-y-1">
                            <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block">
                              {item.product.brand}
                            </span>
                            <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 line-clamp-1">
                              {item.product.name}
                            </h4>
                            <span className="inline-flex gap-2 text-[10px] text-neutral-400 font-semibold mt-0.5">
                              <span>Talla: {item.selectedSize}</span>
                              <span className="text-neutral-200 dark:text-neutral-850">|</span>
                              <span className="truncate max-w-[80px]">{item.selectedColor}</span>
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2 mt-2">
                            <div className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-950 px-2 py-1 rounded-lg">
                              <button
                                onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                                disabled={item.quantity <= 1}
                                className="p-0.5 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 disabled:opacity-40 cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold px-1.5 min-w-4 text-center text-neutral-850 dark:text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                                disabled={item.quantity >= item.product.stock}
                                className="p-0.5 text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 disabled:opacity-40 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-xs font-bold text-neutral-950 dark:text-white">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer billing and coupon */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/20 space-y-4">
                  {/* Coupon layout */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                        <Percent className="w-3.5 h-3.5" />
                      </span>
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Cupón (Ej: SOLEVIP)"
                        className="w-full text-xs pl-8.5 pr-3 py-2 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-xl focus:border-indigo-500 outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3 py-2 bg-neutral-900 hover:bg-neutral-850 dark:bg-neutral-850 dark:hover:bg-neutral-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                    >
                      Aplicar
                    </button>
                  </form>

                  {/* Pricing Breakdown */}
                  <div className="space-y-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-neutral-900 dark:text-white">${subtotal.toFixed(2)}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                        <span>Descuento ({discountPercent}%)</span>
                        <span>-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Envío Certificado</span>
                      <span className="text-emerald-600 dark:text-emerald-450 font-bold uppercase text-[10px] tracking-wider bg-emerald-500/10 px-1.5 py-0.5 rounded-md self-center leading-none">
                        Gratis
                      </span>
                    </div>

                    <div className="flex justify-between border-t border-neutral-200 dark:border-neutral-800 pt-3 text-sm text-neutral-950 dark:text-white">
                      <span className="font-extrabold">Total general</span>
                      <span className="font-black text-base text-indigo-600 dark:text-indigo-400">${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Checkout CTA */}
                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full py-4 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/15 cursor-pointer hover:shadow-indigo-600/25 transition-all"
                  >
                    <span>Proceder a la Pasarela de Pago</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
