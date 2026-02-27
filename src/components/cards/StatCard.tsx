import { GradientText } from '@/components/ui/GradientText'
import { cn } from '@/lib/utils/cn'

interface StatCardProps {
  value: string
  label: string
  description?: string
  index?: number
}

export function StatCard({ value, label, description, index = 0 }: StatCardProps) {
  return (
    <div
      className={cn('text-center animate-fade-in-up')}
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' } as React.CSSProperties}
    >
      <div className="text-display-md font-bold">
        <GradientText>{value}</GradientText>
      </div>
      <p className="text-body-lg font-semibold text-brand-text mt-2">{label}</p>
      {description && (
        <p className="text-body-sm text-brand-muted mt-1">{description}</p>
      )}
    </div>
  )
}
