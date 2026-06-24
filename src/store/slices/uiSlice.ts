import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface UIState {
  darkMode: boolean;
  cartOpen: boolean;
  authModalOpen: boolean;
  authModalTab: 'login' | 'register';
  toasts: ToastMessage[];
}

const isSystemDark = () => {
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
};

const getInitialTheme = (): boolean => {
  const stored = localStorage.getItem('sole_style_dark_mode');
  if (stored !== null) {
    return stored === 'true';
  }
  return isSystemDark();
};

const initialState: UIState = {
  darkMode: getInitialTheme(),
  cartOpen: false,
  authModalOpen: false,
  authModalTab: 'login',
  toasts: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem('sole_style_dark_mode', String(state.darkMode));
      if (state.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.darkMode = action.payload;
      localStorage.setItem('sole_style_dark_mode', String(action.payload));
      if (action.payload) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    setCartOpen: (state, action: PayloadAction<boolean>) => {
      state.cartOpen = action.payload;
    },
    setAuthModalOpen: (state, action: PayloadAction<boolean>) => {
      state.authModalOpen = action.payload;
    },
    setAuthModalTab: (state, action: PayloadAction<'login' | 'register'>) => {
      state.authModalTab = action.payload;
    },
    addToast: (state, action: PayloadAction<{ type: 'success' | 'error' | 'info'; text: string }>) => {
      const id = Date.now().toString();
      state.toasts.push({
        id,
        type: action.payload.type,
        text: action.payload.text,
      });
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter(toast => toast.id !== action.payload);
    },
  },
});

export const {
  toggleDarkMode,
  setDarkMode,
  setCartOpen,
  setAuthModalOpen,
  setAuthModalTab,
  addToast,
  removeToast,
} = uiSlice.actions;

export default uiSlice.reducer;
