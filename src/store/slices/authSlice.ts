import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from '../../types';

// Helper to simulate a JWT token
const generateMockJWT = (email: string): string => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(JSON.stringify({ sub: email, name: email.split('@')[0], exp: Date.now() + 3600000 }));
  const signature = "SoleStyleSecureSignatureHash12345";
  return `${header}.${payload}.${signature}`;
};

// Retrieve initials state from localStorage
const storedToken = localStorage.getItem('sole_style_token');
const storedUserJson = localStorage.getItem('sole_style_user');
let parsedUser: User | null = null;

if (storedToken && storedUserJson) {
  try {
    parsedUser = JSON.parse(storedUserJson);
  } catch (e) {
    localStorage.removeItem('sole_style_token');
    localStorage.removeItem('sole_style_user');
  }
}

const initialState: AuthState = {
  user: parsedUser,
  token: storedToken,
  isAuthenticated: !!storedToken && !!parsedUser,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    authSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
      localStorage.setItem('sole_style_token', action.payload.token);
      localStorage.setItem('sole_style_user', JSON.stringify(action.payload.user));
    },
    authFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      localStorage.removeItem('sole_style_token');
      localStorage.removeItem('sole_style_user');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { authStart, authSuccess, authFailure, logout, clearError } = authSlice.actions;
export { generateMockJWT };
export default authSlice.reducer;
