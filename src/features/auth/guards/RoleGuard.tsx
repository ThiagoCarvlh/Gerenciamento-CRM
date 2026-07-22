import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth.store'
import type { Role } from '@/shared/constants/roles'
import { hasPermission } from '@/shared/utils/permissions'

interface RoleGuardProps {
  children: React.ReactNode
  requiredRole: Role
}

/**
 * Protects routes based on user role.
 * Redirects to dashboard if user lacks required role.
 */
export function RoleGuard({ children, requiredRole }: RoleGuardProps) {
  const user = useAuthStore((s) => s.user)

  if (!user || !hasPermission(user.role, requiredRole)) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
