import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { cn } from '@/shared/utils/cn'

export interface NavItemProps {
  to: string
  icon: ReactNode
  label: string
  disabled?: boolean
}

const baseClasses =
  'flex w-full items-center gap-2.5 rounded-[10px] px-5 py-2.5 text-left font-sans text-[13.5px] font-medium transition-all duration-150 ease-in-out relative'

const inactiveClasses = 'text-white/45 hover:text-white/85 hover:bg-white/[0.06]'

const activeClasses =
  'text-white bg-primary/[0.18] font-semibold before:absolute before:-left-2.5 before:top-1/2 before:h-5 before:w-[3px] before:-translate-y-1/2 before:rounded-[0_3px_3px_0] before:bg-gradient-to-b before:from-primary-light before:to-accent-light'

export function NavItem({ to, icon, label, disabled }: NavItemProps) {
  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className={cn(baseClasses, 'cursor-not-allowed text-white/[0.18] pointer-events-none')}
      >
        {icon}
        {label}
      </span>
    )
  }

  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn(baseClasses, isActive ? activeClasses : inactiveClasses)}
    >
      {icon}
      {label}
    </NavLink>
  )
}
