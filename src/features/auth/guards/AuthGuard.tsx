import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth.store'
import { ROUTES } from '@/shared/constants/routes'

interface AuthGuardProps {
  children: React.ReactNode
}

/**
 * Protects routes from unauthenticated access.
 * Redirects to login if not authenticated.
 */
export function AuthGuard({ children }: AuthGuardProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />
  }

  return <>{children}</>
}
