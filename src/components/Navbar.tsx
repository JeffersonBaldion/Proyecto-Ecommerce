import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { toggleDarkMode, setCartOpen, setAuthModalOpen, setAuthModalTab, addToast } from '../store/slices/uiSlice';
import { logout } from '../store/slices/authSlice';
import { ShoppingBag, Sun, Moon, Search, LogIn, LogOut, User as UserIcon, Keyboard } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
}

export default function Navbar({ searchQuery, setSearchQuery }: NavbarProps) {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector(state => state.ui.darkMode);
  const cartItems = useAppSelector(state => state.cart.items);
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Calculate total items in cart
  const cartQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(addToast({ type: 'info', text: 'Sesión cerrada correctamente' }));
    setProfileDropdownOpen(false);
  };

  const openLoginModal = () => {
    dispatch(setAuthModalTab('login'));
    dispatch(setAuthModalOpen(true));
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-1.5 rounded-xl flex items-center justify-center shadow-md shadow-indigo-600/20">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent select-none">
            SoleStyle
          </span>
        </div>

        {/* Real-time search block */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-neutral-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar marcas, modelos o características..."
              className="w-full pl-10 pr-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50 dark:bg-neutral-900 focus:bg-white dark:focus:bg-neutral-950 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all dark:text-neutral-200"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              >
                Limpiar
              </button>
            )}
          </div>
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-3">
          {/* Light/Dark mode trigger */}
          <button
            onClick={() => dispatch(toggleDarkMode())}
            title={darkMode ? "Pasar a modo claro" : "Pasar a modo oscuro"}
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-neutral-50 dark:hover:bg-neutral-900 rounded-xl transition-all cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4 animate-pulse" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Cart triggers */}
          <button
            onClick={() => dispatch(setCartOpen(true))}
            className="relative p-2 text-neutral-600 dark:text-neutral-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-neutral-50 dark:hover:bg-neutral-900 rounded-xl transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartQuantity > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-rose-500 text-white font-bold text-[9px] w-4 h-4 flex items-center justify-center rounded-full ring-2 ring-white dark:ring-neutral-950 animate-bounce">
                {cartQuantity}
              </span>
            )}
          </button>

          {/* Authentication portal */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1 pl-1 pr-2.5 bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-800 rounded-full border border-neutral-200/40 dark:border-neutral-800 transition-all cursor-pointer"
              >
                <img
                  src={user?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.fullName}`}
                  alt={user?.fullName}
                  className="w-6 h-6 rounded-full ring-1 ring-indigo-500"
                />
                <span className="hidden sm:inline text-xs font-semibold max-w-[80px] truncate text-neutral-800 dark:text-neutral-200">
                  {user?.fullName.split(' ')[0]}
                </span>
              </button>

              {/* Profile Dropdown */}
              {profileDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setProfileDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-xl overflow-hidden z-20">
                    <div className="p-3.5 bg-neutral-50/50 dark:bg-neutral-950/20 border-b border-neutral-100 dark:border-neutral-800">
                      <p className="text-xs font-bold text-neutral-900 dark:text-white truncate">
                        {user?.fullName}
                      </p>
                      <p className="text-[11px] text-neutral-400 truncate mt-0.5">
                        {user?.email}
                      </p>
                      <div className="mt-2 bg-indigo-50 dark:bg-indigo-950/30 text-[10px] text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-lg font-mono truncate max-w-full">
                        JWT: {localStorage.getItem('sole_style_token')?.slice(0, 24)}...
                      </div>
                    </div>
                    <div className="p-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all text-left cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Cerrar Sesión
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              onClick={openLoginModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Conectar</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub header search panel for mobile screens */}
      <div className="md:hidden px-4 pb-2 border-b border-neutral-100 dark:border-neutral-900/60 bg-white dark:bg-neutral-950">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-neutral-400">
            <Search className="w-3.5 h-3.5" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por marca o modelo..."
            className="w-full pl-9 pr-8 py-1.5 text-xs border border-neutral-200 dark:border-neutral-800 rounded-lg bg-neutral-50 dark:bg-neutral-900 focus:bg-white dark:focus:bg-neutral-900 focus:border-indigo-500 outline-none transition-all dark:text-neutral-200"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-[10px] text-neutral-400 hover:text-neutral-600"
            >
              Cerrar
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
