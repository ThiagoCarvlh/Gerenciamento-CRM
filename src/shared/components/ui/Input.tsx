import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { Root as LabelPrimitive } from '@radix-ui/react-label'
import { cn } from '@/shared/utils/cn'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  helperText?: string
  error?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'h-8 text-xs px-3',
  md: 'h-10 text-[13px] px-3.5',
  lg: 'h-12 text-sm px-4',
} as const

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      id,
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      size = 'md',
      ...props
    },
    ref
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <div className="w-full">
        {label && (
          <LabelPrimitive
            htmlFor={inputId}
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            {label}
          </LabelPrimitive>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full rounded-xl border bg-white/90 backdrop-blur-sm font-sans text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-150 ease-in-out disabled:cursor-not-allowed disabled:opacity-50',
              sizeClasses[size],
              leftIcon && 'pl-9',
              rightIcon && 'pr-9',
              error
                ? 'border-rose-300 focus:border-error focus:ring-[3px] focus:ring-error/10'
                : 'border-slate-200 focus:border-primary-light focus:ring-[3px] focus:ring-primary-light/10',
              className
            )}
            {...props}
          />
          {rightIcon && (
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
              {rightIcon}
            </div>
          )}
        </div>
        {error ? (
          <p className="mt-1.5 text-xs text-error">{error}</p>
        ) : helperText ? (
          <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>
        ) : null}
      </div>
    )
  }
)

Input.displayName = 'Input'
