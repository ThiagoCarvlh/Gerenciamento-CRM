export const ROLES = {
  ADMIN: 'admin',
  OPERATOR: 'operador',
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Administrador',
  operador: 'Operador',
}
