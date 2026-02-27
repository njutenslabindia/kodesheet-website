import { cn } from '@/lib/utils/cn'

interface GridBackgroundProps {
  className?: string
}

export function GridBackground({ className }: GridBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute inset-0 pointer-events-none',
        '[mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)]',
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(rgba(30,30,46,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(30,30,46,0.3) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }}
    />
  )
}
