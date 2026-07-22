import type { Role } from '@/shared/constants/roles'

export interface AuthUser {
  id: string
  name: string
  initials: string
  email: string
  role: Role
}

export interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}
