import type { DocStatus } from '@/features/clients/types/clients.types'
import { IcoCheck, IcoClock, IcoX } from '@/shared/components/icons/Icons'

interface StatusBadgeProps {
  status: DocStatus
  size?: 'sm' | 'md'
}

const CONFIG = {
  pendente:  { label: 'Pendente',  cls: 'badge-warning', icon: <IcoClock /> },
  recebido:  { label: 'Recebido',  cls: 'badge-success', icon: <IcoCheck /> },
  incorreto: { label: 'Incorreto', cls: 'badge-error',   icon: <IcoX /> },
} as const

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const cfg = CONFIG[status]
  return (
    <span className={`badge ${size === 'sm' ? 'badge-sm' : 'badge-md'} ${cfg.cls}`}>
      {cfg.icon} {cfg.label}
    </span>
  )
}
