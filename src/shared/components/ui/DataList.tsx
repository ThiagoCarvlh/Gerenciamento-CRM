import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/shared/utils/cn'

export const DataList = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'divide-y divide-slate-100 overflow-hidden rounded-card border border-[color:var(--border-card)] bg-white',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
DataList.displayName = 'DataList'

export interface DataListItemProps {
  leading?: ReactNode
  title: string
  subtitle?: string
  meta?: ReactNode
  trailing?: ReactNode
  interactive?: boolean
  accentColor?: string
  onClick?: () => void
  className?: string
}

export function DataListItem({
  leading,
  title,
  subtitle,
  meta,
  trailing,
  interactive,
  accentColor,
  onClick,
  className,
}: DataListItemProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3.5 px-5 py-3.5 transition-colors duration-150',
        interactive && 'hover:bg-slate-50 cursor-pointer',
        className
      )}
      style={accentColor ? { borderLeft: `3.5px solid ${accentColor}` } : undefined}
      onClick={interactive ? onClick : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
    >
      {leading && <div className="flex-shrink-0">{leading}</div>}
      <div className="min-w-0 flex-1">
        <div className="truncate text-[14px] font-medium text-slate-900">{title}</div>
        {subtitle && <div className="truncate text-xs text-slate-500">{subtitle}</div>}
        {meta && <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">{meta}</div>}
      </div>
      {trailing && <div className="flex-shrink-0 text-right">{trailing}</div>}
    </div>
  )
}
