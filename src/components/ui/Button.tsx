'use client'

import { cn } from '@/lib/utils/cn'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'gradient'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-accent text-white hover:bg-brand-accent/90 shadow-glow-accent/20',
  secondary:
    'bg-brand-surface text-brand-text border border-brand-border hover:border-brand-accent/50 hover:bg-brand-surface/80',
  ghost:
    'text-brand-muted hover:text-brand-text hover:bg-brand-surface/60',
  outline:
    'border border-brand-border text-brand-text hover:border-brand-accent/50 hover:text-brand-accent bg-transparent',
  gradient:
    'bg-gradient-to-r from-brand-accent to-brand-highlight text-white hover:opacity-90 shadow-glow-accent/20',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-body-sm font-medium rounded-xl',
  md: 'px-6 py-3 text-body-md font-medium rounded-xl',
  lg: 'px-8 py-4 text-body-lg font-semibold rounded-2xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center gap-2 transition-all duration-250',
          'focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      >
        {isLoading ? (
          <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
        ) : null}
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
