import { cn } from '@/lib/utils/cn'

type BadgeVariant = 'default' | 'accent' | 'highlight' | 'success' | 'warning' | 'muted' | 'live'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-brand-surface border-brand-border text-brand-muted',
  accent: 'bg-brand-accent/15 border-brand-accent/30 text-brand-accent',
  highlight: 'bg-brand-highlight/15 border-brand-highlight/30 text-brand-highlight',
  success: 'bg-green-500/15 border-green-500/30 text-green-400',
  warning: 'bg-yellow-500/15 border-yellow-500/30 text-yellow-400',
  muted: 'bg-brand-surface/50 border-brand-border/50 text-brand-muted/60',
  live: 'bg-red-500/15 border-red-500/30 text-red-400',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-label-sm',
        variantStyles[variant],
        className,
      )}
    >
      {variant === 'live' && (
        <span className="relative flex h-2 w-2">
          <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
        </span>
      )}
      {children}
    </span>
  )
}
