import { cn } from '@/lib/utils/cn'

interface TagProps {
  children: React.ReactNode
  className?: string
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-lg',
        'bg-brand-surface border border-brand-border',
        'text-label-sm text-brand-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}
