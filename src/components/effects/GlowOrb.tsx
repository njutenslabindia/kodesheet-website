import { cn } from '@/lib/utils/cn'

interface GlowOrbProps {
  color?: 'accent' | 'highlight'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  opacity?: number
}

const sizeMap = {
  sm: 'w-48 h-48',
  md: 'w-72 h-72',
  lg: 'w-96 h-96',
  xl: 'w-[600px] h-[600px]',
}

const colorMap = {
  accent: 'bg-brand-accent',
  highlight: 'bg-brand-highlight',
}

export function GlowOrb({ color = 'accent', size = 'lg', className, opacity = 20 }: GlowOrbProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute rounded-full blur-3xl pointer-events-none',
        sizeMap[size],
        colorMap[color],
        className,
      )}
      style={{ opacity: opacity / 100 }}
    />
  )
}
