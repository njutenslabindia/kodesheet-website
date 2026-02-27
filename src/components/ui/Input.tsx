import { cn } from '@/lib/utils/cn'
import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={id} className="block text-body-sm font-medium text-brand-text mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            'w-full px-4 py-3 rounded-xl bg-brand-surface border border-brand-border',
            'text-brand-text placeholder:text-brand-muted text-body-md',
            'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
            'transition-all duration-200',
            error && 'border-red-500/50 focus:ring-red-500',
            className,
          )}
          {...props}
        />
        {error && <p className="mt-1.5 text-body-sm text-red-400">{error}</p>}
      </div>
    )
  },
)

Input.displayName = 'Input'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={id} className="block text-body-sm font-medium text-brand-text mb-2">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={cn(
            'w-full px-4 py-3 rounded-xl bg-brand-surface border border-brand-border',
            'text-brand-text placeholder:text-brand-muted text-body-md',
            'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
            'transition-all duration-200 resize-none',
            error && 'border-red-500/50 focus:ring-red-500',
            className,
          )}
          {...props}
        />
        {error && <p className="mt-1.5 text-body-sm text-red-400">{error}</p>}
      </div>
    )
  },
)

Textarea.displayName = 'Textarea'
