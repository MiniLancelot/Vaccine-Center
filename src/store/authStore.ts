import { create } from 'zustand';

export interface User {
  // username: string;
  email: string;
  role?: string;
  id?: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, accessToken: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  login: (user: User, accessToken: string) => set({ 
    user, 
    accessToken, 
    isAuthenticated: true,
    isLoading: false 
  }),
  logout: () => set({ 
    user: null, 
    accessToken: null, 
    isAuthenticated: false,
    isLoading: false 
  }),
  setLoading: (loading: boolean) => set({ isLoading: loading }),
  clearAuth: () => set({ 
    user: null, 
    accessToken: null, 
    isAuthenticated: false,
    isLoading: false 
  }),
})); 