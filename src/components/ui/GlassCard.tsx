import { cn } from '@/lib/utils/cn'
import { type HTMLAttributes } from 'react'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  noPadding?: boolean
}

export function GlassCard({ children, className, hover = true, noPadding = false, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        'bg-brand-surface/50 backdrop-blur-sm border border-brand-border rounded-2xl',
        !noPadding && 'p-8',
        hover && [
          'transition-all duration-250',
          'hover:border-brand-accent/30 hover:-translate-y-1 hover:shadow-card-hover',
        ],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
