import { GlassCard } from '@/components/ui/GlassCard'
import { Avatar } from '@/components/ui/Avatar'
import { Rating } from '@/components/ui/Rating'
import type { Testimonial } from '@/lib/types/testimonial'
import { cn } from '@/lib/utils/cn'

interface TestimonialCardProps {
  testimonial: Testimonial
  index?: number
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <GlassCard
      className={cn('flex flex-col gap-6 animate-fade-in-up')}
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' } as React.CSSProperties}
    >
      {/* Quote icon */}
      <svg
        className="w-8 h-8 text-brand-accent/40"
        fill="currentColor"
        viewBox="0 0 32 32"
        aria-hidden="true"
      >
        <path d="M10 8C5.6 8 2 11.6 2 16v10h10V16H6c0-2.2 1.8-4 4-4V8zm20 0c-4.4 0-8 3.6-8 8v10h10V16h-6c0-2.2 1.8-4 4-4V8z" />
      </svg>

      {/* Content */}
      <p className="text-body-md text-brand-muted leading-relaxed flex-1">
        &ldquo;{testimonial.content}&rdquo;
      </p>

      {/* Rating */}
      <Rating value={testimonial.rating} size="sm" />

      {/* Author */}
      <div className="flex items-center gap-4 pt-2 border-t border-brand-border">
        <Avatar src={testimonial.avatar} alt={testimonial.name} size={44} />
        <div>
          <p className="text-body-md font-semibold text-brand-text">{testimonial.name}</p>
          <p className="text-body-sm text-brand-muted">
            {testimonial.role}
            {testimonial.company && ` · ${testimonial.company}`}
          </p>
        </div>
      </div>

      {/* Course */}
      {testimonial.courseTitle && (
        <p className="text-label-sm text-brand-accent/70 -mt-2">
          {testimonial.courseTitle}
        </p>
      )}
    </GlassCard>
  )
}
