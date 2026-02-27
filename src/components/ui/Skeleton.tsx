import { cn } from '@/lib/utils/cn'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'rounded-lg bg-brand-surface',
        'relative overflow-hidden',
        'after:absolute after:inset-0',
        'after:bg-shimmer-gradient after:bg-[length:200%_100%]',
        'after:animate-shimmer',
        className,
      )}
      aria-hidden="true"
    />
  )
}

export function CourseCardSkeleton() {
  return (
    <div className="bg-brand-surface/50 border border-brand-border rounded-2xl overflow-hidden">
      <Skeleton className="aspect-video w-full rounded-none" />
      <div className="p-8 space-y-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-3/4" />
        <div className="flex gap-3 items-center">
          <Skeleton className="h-8 w-8 rounded-full" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="flex gap-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
      <div className="border-t border-brand-border p-8 pt-6 flex justify-between items-center">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-10 w-28" />
      </div>
    </div>
  )
}
