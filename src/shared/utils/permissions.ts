import type { Role } from '../constants/roles'

/**
 * Check if a user role has access to a specific permission
 */
export function hasPermission(userRole: Role, requiredRole: Role): boolean {
  if (userRole === 'admin') return true
  return userRole === requiredRole
}

/**
 * Check if the user can perform write operations (create, edit, delete)
 */
export function canWrite(userRole: Role): boolean {
  return userRole === 'admin'
}

/**
 * Check if the user can access financial data
 */
export function canAccessFinancial(userRole: Role): boolean {
  return userRole === 'admin'
}

/**
 * Check if the user can send bulk communications
 */
export function canSendBulkEmail(userRole: Role): boolean {
  return userRole === 'admin'
}
