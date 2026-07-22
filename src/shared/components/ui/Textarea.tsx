import { forwardRef, useId, type TextareaHTMLAttributes } from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { cn } from '@/shared/utils/cn'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, helperText, error, id, rows = 4, ...props }, ref) => {
    const generatedId = useId()
    const textareaId = id ?? generatedId
    const helperId = `${textareaId}-helper`
    const errorId = `${textareaId}-error`

    return (
      <div className="w-full">
        {label && (
          <LabelPrimitive.Root
            htmlFor={textareaId}
            className="mb-1.5 block text-[13px] font-medium text-text"
          >
            {label}
          </LabelPrimitive.Root>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={cn(
            'w-full rounded-xl border bg-white/90 backdrop-blur-sm font-sans text-[13px] text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-150 ease-in-out px-3.5 py-2.5 resize-y disabled:cursor-not-allowed disabled:opacity-50',
            error
              ? 'border-rose-300 focus:border-error focus:ring-[3px] focus:ring-error/10'
              : 'border-slate-200 focus:border-primary-light focus:ring-[3px] focus:ring-primary-light/10',
            className,
          )}
          {...props}
        />
        {error ? (
          <p id={errorId} className="mt-1.5 text-xs text-error">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="mt-1.5 text-xs text-text-muted">
            {helperText}
          </p>
        ) : null}
      </div>
    )
  },
)

Textarea.displayName = 'Textarea'
