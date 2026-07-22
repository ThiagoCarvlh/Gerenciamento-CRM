import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'
import { cn } from '@/shared/utils/cn'

export const buttonVariants = cva(
  'relative inline-flex items-center justify-center gap-2 rounded-control font-sans font-semibold transition-all duration-150 ease-in-out focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary-light/40 disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-br from-primary to-primary-light text-white shadow-button hover:shadow-button-hover hover:-translate-y-px',
        secondary:
          'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:shadow-sm hover:-translate-y-px',
        ghost: 'bg-transparent text-slate-600 hover:bg-slate-100',
        destructive:
          'bg-error text-white shadow-[0_2px_8px_rgba(225,29,72,0.25)] hover:shadow-[0_4px_16px_rgba(225,29,72,0.35)] hover:-translate-y-px',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-9 px-5 text-[13px]',
        lg: 'h-11 px-6 text-sm',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      type = 'button',
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'

    return (
      <Comp
        ref={ref}
        type={type}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading && <Loader2 className="absolute animate-spin" />}
        <span className={cn(isLoading && 'opacity-0')}>
          {leftIcon}
          {children}
          {rightIcon}
        </span>
      </Comp>
    )
  }
)

Button.displayName = 'Button'
