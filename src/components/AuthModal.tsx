import React, { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { setAuthModalOpen, setAuthModalTab, addToast } from '../store/slices/uiSlice';
import { authStart, authSuccess, authFailure, generateMockJWT } from '../store/slices/authSlice';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Mail, User, Check, Eye, EyeOff } from 'lucide-react';

export default function AuthModal() {
  const isOpen = useAppSelector(state => state.ui.authModalOpen);
  const activeTab = useAppSelector(state => state.ui.authModalTab);
  const authLoading = useAppSelector(state => state.auth.loading);
  const authError = useAppSelector(state => state.auth.error);
  
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Reset fields on open/close
  useEffect(() => {
    if (isOpen) {
      setEmail('');
      setFullName('');
      setPassword('');
      setShowPassword(false);
    }
  }, [isOpen, activeTab]);

  const handleClose = () => {
    if (!authLoading) {
      dispatch(setAuthModalOpen(false));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      dispatch(addToast({ type: 'error', text: 'Todos los campos son requeridos' }));
      return;
    }

    if (activeTab === 'register' && !fullName) {
      dispatch(addToast({ type: 'error', text: 'Por favor ingresa tu nombre completo' }));
      return;
    }

    if (password.length < 6) {
      dispatch(addToast({ type: 'error', text: 'La contraseña debe tener al menos 6 caracteres' }));
      return;
    }

    dispatch(authStart());

    setTimeout(() => {
      try {
        // Fetch mock databases of registered users
        const localUsersStr = localStorage.getItem('sole_style_registered_users');
        const registeredUsers = localUsersStr ? JSON.parse(localUsersStr) : [
          { email: 'test@example.com', fullName: 'Tester Pérez', password: 'password123' }
        ];

        if (activeTab === 'login') {
          // Find matching account
          const matched = registeredUsers.find(
            (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
          );

          if (matched) {
            const token = generateMockJWT(matched.email);
            dispatch(authSuccess({
              user: {
                id: `usr-${Date.now()}`,
                email: matched.email,
                fullName: matched.fullName,
                avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${matched.fullName}`,
              },
              token,
            }));
            dispatch(addToast({ type: 'success', text: `¡Bienvenido de vuelta, ${matched.fullName}!` }));
            dispatch(setAuthModalOpen(false));
          } else {
            dispatch(authFailure('Las credenciales proporcionadas no son válidas.'));
            dispatch(addToast({ type: 'error', text: 'Credenciales inválidas' }));
          }
        } else {
          // Register flow
          const alreadyExists = registeredUsers.some(
            (u: any) => u.email.toLowerCase() === email.toLowerCase()
          );

          if (alreadyExists) {
            dispatch(authFailure('Esta dirección de correo electrónico ya se encuentra registrada.'));
            dispatch(addToast({ type: 'error', text: 'El correo ya está registrado' }));
            return;
          }

          // Save new account
          const newAccount = { email, fullName, password };
          registeredUsers.push(newAccount);
          localStorage.setItem('sole_style_registered_users', JSON.stringify(registeredUsers));

          const token = generateMockJWT(email);
          dispatch(authSuccess({
            user: {
              id: `usr-${Date.now()}`,
              email: email,
              fullName: fullName,
              avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${fullName}`,
            },
            token,
          }));
          dispatch(addToast({ type: 'success', text: '¡Registro exitoso! Cuenta creada de forma segura.' }));
          dispatch(setAuthModalOpen(false));
        }
      } catch (err) {
        dispatch(authFailure('Ocurrió un error en el servidor virtual de autenticación.'));
      }
    }, 800); // simulated latency
  };

  const injectTestCredentials = () => {
    setEmail('test@example.com');
    setPassword('password123');
    setFullName('Tester Pérez');
    dispatch(addToast({ type: 'info', text: 'Credenciales de prueba cargadas' }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden z-10 p-8 text-neutral-900 dark:text-neutral-100"
          >
            {/* Header / Dismiss */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold tracking-tight">
                {activeTab === 'login' ? 'Iniciar Sesión' : 'Crea tu Cuenta'}
              </h2>
              <button
                disabled={authLoading}
                onClick={handleClose}
                className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors disabled:opacity-50"
              >
                <X className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
              </button>
            </div>

            {/* Simulated Banner for Secure Auth */}
            <div className="mb-6 p-3 bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-200/50 dark:border-neutral-800 rounded-xl text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              🔑 Capa de protección con firma JWT simulada. Prueba usando las credenciales predeterminadas o regístrate para crear un token local persistente.
            </div>

            {/* TAB SELECTION */}
            <div className="flex gap-2 p-1 bg-neutral-100 dark:bg-neutral-950 rounded-2xl mb-6">
              <button
                type="button"
                onClick={() => dispatch(setAuthModalTab('login'))}
                disabled={authLoading}
                className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all ${
                  activeTab === 'login'
                    ? 'bg-white dark:bg-neutral-800 shadow text-indigo-600 dark:text-indigo-400'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => dispatch(setAuthModalTab('register'))}
                disabled={authLoading}
                className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all ${
                  activeTab === 'register'
                    ? 'bg-white dark:bg-neutral-800 shadow text-indigo-600 dark:text-indigo-400'
                    : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                }`}
              >
                Registrar
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {activeTab === 'register' && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1.5">
                    Nombre Completo
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-neutral-400">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Juan Pérez"
                      disabled={authLoading}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-sm border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-950 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all dark:text-white"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1.5">
                  Correo Electrónico
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-neutral-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="ejemplo@correo.com"
                    disabled={authLoading}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 text-sm border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-950 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1.5">
                  Contraseña
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-neutral-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Mínimo 6 caracteres"
                    disabled={authLoading}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 text-sm border border-neutral-200 dark:border-neutral-800 rounded-2xl bg-neutral-50/50 dark:bg-neutral-950/30 focus:bg-white dark:focus:bg-neutral-950 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <div className="text-xs font-semibold text-rose-500 bg-rose-500/10 p-3 rounded-xl border border-rose-500/20 leading-relaxed">
                  ⚠️ {authError}
                </div>
              )}

              {/* ACTION BUTTON */}
              <button
                type="submit"
                disabled={authLoading}
                className="relative w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-2xl text-sm transition-all shadow-lg shadow-indigo-600/15 disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer"
              >
                {authLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <span>{activeTab === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}</span>
                )}
              </button>
            </form>

            {/* Quick Test Login Assistant */}
            {activeTab === 'login' && (
              <div className="mt-6 pt-5 border-t border-neutral-100 dark:border-neutral-800 flex flex-col items-center">
                <span className="text-xs text-neutral-400 dark:text-neutral-500 mb-2">¿Quieres probar rápido?</span>
                <button
                  type="button"
                  onClick={injectTestCredentials}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Usar credenciales de prueba autocompletadas
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
