import { cn } from '@/lib/utils/cn'
import { GradientText } from './GradientText'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  highlight?: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <p className="text-label-sm text-brand-accent uppercase tracking-widest mb-4">
          {eyebrow}
        </p>
      )}
      <h2 className="text-display-sm font-bold text-brand-text">
        {title}{' '}
        {highlight && <GradientText>{highlight}</GradientText>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-body-lg text-brand-muted max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  )
}
