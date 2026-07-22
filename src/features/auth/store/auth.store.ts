import { create } from 'zustand'
import type { AuthState } from '../types/auth.types'

/**
 * Zustand store for authentication state.
 * MVP: hardcoded admin user. Replace with real API auth later.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: {
    id: 'admin-1',
    name: 'M. Admin',
    initials: 'MA',
    email: 'admin@nexuscrm.com.br',
    role: 'admin',
  },
  isAuthenticated: true,

  login: async (email: string, _password: string) => {
    // TODO: Replace with real API call
    if (email) {
      set({
        isAuthenticated: true,
        user: {
          id: 'admin-1',
          name: 'M. Admin',
          initials: 'MA',
          email,
          role: 'admin',
        },
      })
      return true
    }
    return false
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
  },
}))
