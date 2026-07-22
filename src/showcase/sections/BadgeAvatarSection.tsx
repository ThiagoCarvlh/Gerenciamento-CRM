import { Badge, Avatar } from '@/shared/components/ui'
import { Clock, Check, X } from 'lucide-react'

const BADGE_VARIANTS = ['success', 'warning', 'error', 'neutral', 'info'] as const

export function BadgeAvatarSection() {
  return (
    <section id="badges-avatars" className="flex flex-col gap-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">Selos &amp; Avatares</h2>
        <p className="mt-1 text-sm text-slate-500">
          Estados de status e identidade visual do cliente.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {BADGE_VARIANTS.map((variant) => (
          <Badge key={variant} variant={variant}>
            {variant}
          </Badge>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="success" icon={<Check size={12} />}>
          Recebido
        </Badge>
        <Badge variant="warning" icon={<Clock size={12} />}>
          Pendente
        </Badge>
        <Badge variant="error" icon={<X size={12} />}>
          Incorreto
        </Badge>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <Avatar initials="MF" color="#4F46E5" size={36} />
        <Avatar initials="JS" color="#059669" size={46} />
        <Avatar initials="AC" color="#D97706" size={64} />
        <Avatar initials="RL" color="#E11D48" size={72} />
      </div>
    </section>
  )
}
