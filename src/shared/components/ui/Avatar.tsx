import type { CSSProperties } from 'react'
import { cn } from '@/shared/utils/cn'

export interface AvatarProps {
  initials: string
  color: string
  size?: number
  className?: string
}

export function Avatar({ initials, color, size = 40, className }: AvatarProps) {
  const style: CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    background: `linear-gradient(135deg, ${color}, ${color}cc)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 700,
    flexShrink: 0,
    fontSize: size > 52 ? Math.round(size * 0.28) : Math.round(size * 0.34),
    letterSpacing: '-0.5px',
    boxShadow: `0 2px 10px ${color}40`,
  }

  return (
    <div className={cn('font-display', className)} style={style}>
      {initials}
    </div>
  )
}
