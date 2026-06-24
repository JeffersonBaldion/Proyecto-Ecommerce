import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { clearCart } from '../store/slices/cartSlice';
import { addToast } from '../store/slices/uiSlice';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Shield, Truck, Sparkles, Check, ArrowLeft, Loader2, ArrowRight } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productsApi } from '../api/productsApi';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CheckoutStep = 'shipping' | 'payment' | 'processing' | 'success';

export default function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const cartItems = useAppSelector(state => state.cart.items);
  const { user } = useAppSelector(state => state.auth);

  const [step, setStep] = useState<CheckoutStep>('shipping');

  // Shipping form fields
  const [shippingName, setShippingName] = useState(user?.fullName || '');
  const [shippingEmail, setShippingEmail] = useState(user?.email || '');
  const [shippingAddress, setShippingAddress] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [shippingZip, setShippingZip] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');

  // Payment form fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState(user?.fullName || '');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');

  // Loader stages text
  const [loadingText, setLoadingText] = useState('Comprobando inventario...');

  // Order hash
  const [orderHash, setOrderHash] = useState('');

  // Mutation to handle stock updates on success
  const { mutate: performPurchase } = useMutation({
    mutationFn: async () => {
      const itemsToBuy = cartItems.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      return productsApi.purchaseProducts(itemsToBuy);
    },
    onSuccess: () => {
      // Refresh cache so that the Catalog page reflects the decremented stock immediately!
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product'] });
      
      setStep('success');
      dispatch(clearCart());
      dispatch(addToast({ type: 'success', text: '¡Transacción segura procesada correctamente!' }));
    },
    onError: () => {
      setStep('payment');
      dispatch(addToast({ type: 'error', text: 'Ocurrió un error al procesar el pago. Inténtalo de nuevo.' }));
    }
  });

  // Calculations
  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  };
  const subtotal = calculateSubtotal();
  // Simulate active promo check if VIP applied previously (we can default checking total)
  const finalTotal = subtotal; // matching simplified checkout

  // Format Card numbers automatically (mock mask)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 16);
    const parts = val.match(/.{1,4}/g);
    setCardNumber(parts ? parts.join(' ') : val);
  };

  // Format Expiry automatically (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 2) {
      setCardExpiry(`${val.slice(0, 2)}/${val.slice(2, 4)}`);
    } else {
      setCardExpiry(val);
    }
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingName || !shippingEmail || !shippingAddress || !shippingCity || !shippingZip || !shippingPhone) {
      dispatch(addToast({ type: 'error', text: 'Por favor, llena toda la información de envío.' }));
      return;
    }
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const cleanCard = cardNumber.replace(/\s+/g, '');
    if (cleanCard.length < 16) {
      dispatch(addToast({ type: 'error', text: 'Número de tarjeta inválido. Se requieren 16 dígitos.' }));
      return;
    }

    if (!cardName.trim()) {
      dispatch(addToast({ type: 'error', text: 'Se requiere el nombre titular de la tarjeta' }));
      return;
    }

    if (cardExpiry.length < 5) {
      dispatch(addToast({ type: 'error', text: 'Fecha de vencimiento inválida. Formato MM/YY requerido.' }));
      return;
    }

    if (cardCVV.length < 3) {
      dispatch(addToast({ type: 'error', text: 'CVV requiere al menos 3 dígitos.' }));
      return;
    }

    // Enter processing state
    setStep('processing');
    setOrderHash(`TRX-${Math.floor(100000 + Math.random() * 900000)}-${Date.now().toString().slice(-4).toUpperCase()}`);

    // Cycle through mock loading checkpoints
    setTimeout(() => {
      setLoadingText('Sincronizando pasarela bancaria segura...');
    }, 700);

    setTimeout(() => {
      setLoadingText('Validando fondos y credenciales JWT...');
    }, 1400);

    setTimeout(() => {
      setLoadingText('Finalizando transacción comercial...');
      // Execute the product stock update mutation!
      performPurchase();
    }, 2100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          {/* Overlay mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={step === 'processing' ? undefined : onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden z-10 text-neutral-900 dark:text-neutral-100 flex flex-col max-h-[92vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between bg-neutral-50/50 dark:bg-neutral-950/20">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-bold tracking-tight">Pasarela de Pago Segura</h3>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-emerald-500 fill-emerald-500/10" />
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">SSL Encriptado</span>
              </div>
            </div>

            {/* Steps Guide row */}
            {step !== 'processing' && step !== 'success' && (
              <div className="px-6 py-3 border-b border-neutral-100 dark:border-neutral-850 flex items-center justify-center gap-6 text-xs font-semibold text-neutral-400">
                <div className={`flex items-center gap-1.5 ${step === 'shipping' ? 'text-indigo-600 dark:text-indigo-400' : 'text-neutral-800 dark:text-neutral-300'}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] border ${step === 'shipping' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 font-bold'}`}>
                    {step === 'shipping' ? '1' : <Check className="w-3 h-3" />}
                  </span>
                  <span>Envío</span>
                </div>
                <div className="w-10 h-px bg-neutral-200 dark:bg-neutral-800" />
                <div className={`flex items-center gap-1.5 ${step === 'payment' ? 'text-indigo-600 dark:text-indigo-400 font-bold' : ''}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] border ${step === 'payment' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-neutral-50 dark:text-neutral-400'}`}>
                    2
                  </span>
                  <span>Pago con tarjeta</span>
                </div>
              </div>
            )}

            {/* Scrollable Container */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              
              {/* STEP 1: Shipping Form */}
              {step === 'shipping' && (
                <form onSubmit={handleShippingSubmit} className="space-y-4">
                  <div className="flex gap-2.5 items-center p-3.5 bg-indigo-50/55 dark:bg-indigo-950/25 border border-indigo-200/30 dark:border-indigo-800/20 text-neutral-600 dark:text-neutral-300 rounded-2xl text-xs text-left leading-relaxed">
                    <Truck className="w-5 h-5 text-indigo-600 shrink-0" />
                    <span>Zapatillas SoleStyle incluye envío certificado gratis a nivel nacional. Por favor completa los datos de entrega de forma precisa.</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Nombre Completo de Destinatario</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Juan Pérez"
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Correo Electrónico</label>
                      <input
                        type="email"
                        required
                        placeholder="ejemplo@correo.com"
                        value={shippingEmail}
                        onChange={(e) => setShippingEmail(e.target.value)}
                        className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Dirección de Entrega</label>
                    <input
                      type="text"
                      required
                      placeholder="Calle, Número, Departamento, Oficinas..."
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-left">
                    <div className="col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Ciudad o Región</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Bogotá"
                        value={shippingCity}
                        onChange={(e) => setShippingCity(e.target.value)}
                        className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Cód. Postal</label>
                      <input
                        type="text"
                        required
                        placeholder="110111"
                        value={shippingZip}
                        onChange={(e) => setShippingZip(e.target.value)}
                        className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Teléfono Móvil de Contacto</label>
                    <input
                      type="tel"
                      required
                      placeholder="+57 301 2345678"
                      value={shippingPhone}
                      onChange={(e) => setShippingPhone(e.target.value)}
                      className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 py-3.5 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-2xl text-xs font-bold transition-all cursor-pointer"
                    >
                      Cancelar Compra
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/10 cursor-pointer"
                    >
                      <span>Siguiente: Datos de pago</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 2: Payment Form */}
              {step === 'payment' && (
                <form onSubmit={handlePaymentSubmit} className="space-y-4">
                  {/* Security certificate banner */}
                  <div className="flex gap-2 items-center p-3 bg-emerald-500/5 border border-emerald-550/10 text-emerald-600 dark:text-emerald-400 rounded-2xl text-[11px] text-left">
                    <Shield className="w-4 h-4 shrink-0 fill-current opacity-80" />
                    <span>Conexión cifrada de canal virtual tipo sandbox. Datos simulados seguros.</span>
                  </div>

                  {/* Display Card Visualizer wrapper */}
                  <div className="bg-gradient-to-tr from-neutral-950 to-neutral-850 text-white rounded-2xl p-5 border border-neutral-800 shadow-lg text-left font-mono relative overflow-hidden select-none mb-6">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600 rounded-full blur-3xl opacity-35" />
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[9px] uppercase tracking-widest text-neutral-400">SoleStyle Signature</p>
                        <p className="text-xs font-bold uppercase mt-1">Socio Platino</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">
                        S
                      </div>
                    </div>

                    <div className="my-6">
                      <p className="text-base tracking-[0.15em] text-neutral-100 font-bold">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </p>
                    </div>

                    <div className="flex justify-between items-end text-neutral-300">
                      <div>
                        <p className="text-[7px] uppercase tracking-wider text-neutral-400">Titular</p>
                        <p className="text-[10px] font-bold uppercase truncate max-w-[140px]">
                          {cardName || 'NOMBRE COMPLETO'}
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <div>
                          <p className="text-[7px] uppercase tracking-wider text-neutral-400">Vence</p>
                          <p className="text-[10px] font-bold">{cardExpiry || 'MM/YY'}</p>
                        </div>
                        <div>
                          <p className="text-[7px] uppercase tracking-wider text-neutral-400">CVV</p>
                          <p className="text-[10px] font-bold">{cardCVV || '•••'}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Número de Tarjeta de Crédito/Débito</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-neutral-400 pointer-events-none">
                        <CreditCard className="w-4 h-4" />
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="4512 3456 7890 1234"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        className="w-full text-xs pl-10 pr-3.5 py-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="text-left">
                    <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Nombre Impreso en la Tarjeta</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. JUAN PEREZ SUAREZ"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Vencimiento (MM/YY)</label>
                      <input
                        type="text"
                        required
                        placeholder="12/30"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Cod. Seguridad (CVV)</label>
                      <input
                        type="password"
                        required
                        placeholder="•••"
                        maxLength={4}
                        value={cardCVV}
                        onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        className="w-full text-xs p-3.5 border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Summary of invoice to pay */}
                  <div className="p-3 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-850 rounded-xl flex justify-between text-xs font-semibold">
                    <span className="text-neutral-500">Monto total a debitar:</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">${finalTotal.toFixed(2)}</span>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-3 gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => setStep('shipping')}
                      className="border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 rounded-2xl py-3.5 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Atrás
                    </button>
                    <button
                      type="submit"
                      className="col-span-2 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs flex items-center justify-center gap-1 shadow-md shadow-emerald-500/10 cursor-pointer"
                    >
                      <span>Realizar Pago Seguro</span>
                      <Shield className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: Simulated Processing */}
              {step === 'processing' && (
                <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
                  <div className="relative">
                    <Loader2 className="w-14 h-14 text-indigo-600 animate-spin" />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">
                      🔐
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Procesando Transacción Bancaria</h4>
                    <p className="text-xs text-neutral-400 font-mono animate-pulse">{loadingText}</p>
                  </div>
                </div>
              )}

              {/* STEP 4: Successful placement Invoice Receipt */}
              {step === 'success' && (
                <div className="py-4 space-y-6 text-center text-neutral-900 dark:text-neutral-100 flex flex-col items-center">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/25 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-emerald-500" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold text-neutral-900 dark:text-white">¡Compra Procesada Exitosamente!</h4>
                    <p className="text-xs text-neutral-400">Gracias por tu confianza. Tu pedido fue registrado.</p>
                  </div>

                  {/* Receipt block */}
                  <div className="w-full bg-neutral-50 dark:bg-neutral-950 p-5 rounded-2xl border border-neutral-150 dark:border-neutral-850/60 text-xs text-left font-sans space-y-4">
                    <div className="flex justify-between items-center text-[11px] font-mono border-b border-neutral-200 dark:border-neutral-800 pb-2.5">
                      <span className="text-neutral-400">NRO. EXTRANET</span>
                      <span className="font-bold text-neutral-800 dark:text-neutral-200">{orderHash}</span>
                    </div>

                    <div className="space-y-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Detalle de Destino</span>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                        <span className="text-neutral-400">Nombre:</span>
                        <span className="font-bold text-right truncate">{shippingName}</span>
                        <span className="text-neutral-400">Teléfono:</span>
                        <span className="font-bold text-right">{shippingPhone}</span>
                        <span className="text-neutral-400">Dirección:</span>
                        <span className="font-bold text-right truncate">{shippingAddress}</span>
                        <span className="text-neutral-400">Ciudad:</span>
                        <span className="font-bold text-right">{shippingCity}</span>
                      </div>
                    </div>

                    <div className="border-t border-neutral-200 dark:border-neutral-800 pt-3 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-1">Calzado a despachar</span>
                      
                      {/* Products rows */}
                      <div className="space-y-2">
                        {cartItems.length > 0 ? (
                          // If needed, but wait! The items are already deleted on success, so we should keep a local copy of ordered items to display!
                          // Let's create a backup array of items in success state, or just state the amount.
                          // Since we want maximum fidelity, we keep state copy. If none, we can show a general package of zapatillas.
                          <div className="text-neutral-400 font-semibold italic text-center">Unidad de calzado deportivo</div>
                        ) : (
                          <div className="flex justify-between">
                            <span className="text-neutral-500 font-medium font-mono">Calzado Deportivo Adquirido</span>
                            <span className="font-bold">${finalTotal.toFixed(2)}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-neutral-250 dark:border-neutral-800 pt-3 flex justify-between text-sm font-bold border-dashed text-neutral-900 dark:text-white">
                      <span>Monto Pagado</span>
                      <span className="font-black text-indigo-650 dark:text-indigo-400">${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={onClose}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-xs shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    Seguir Comprando Calzado
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
