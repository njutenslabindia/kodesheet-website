import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { GlassCard } from '@/components/ui/GlassCard'
import { cn } from '@/lib/utils/cn'
import type { Workshop } from '@/lib/types/workshop'

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatTime(isoString: string): string {
  return new Date(isoString).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

interface WorkshopCardProps {
  workshop: Workshop
  index?: number
}

export function WorkshopCard({ workshop, index = 0 }: WorkshopCardProps) {
  const spotsLeft = workshop.maxAttendees - workshop.registeredCount
  const fillPercent = Math.round((workshop.registeredCount / workshop.maxAttendees) * 100)

  return (
    <GlassCard
      noPadding
      className={cn('overflow-hidden flex flex-col animate-fade-in-up')}
      style={{ animationDelay: `${index * 75}ms`, animationFillMode: 'both' } as React.CSSProperties}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-t-2xl overflow-hidden">
        <Image
          src={workshop.thumbnail}
          alt={workshop.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Status badges */}
        <div className="absolute top-3 left-3">
          {workshop.status === 'live-now' && (
            <Badge variant="live">LIVE NOW</Badge>
          )}
          {workshop.status === 'recording-available' && (
            <Badge variant="highlight">Recording Available</Badge>
          )}
          {workshop.status === 'sold-out' && (
            <Badge variant="default">Sold Out</Badge>
          )}
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-black/70 text-white text-label-sm px-2.5 py-1 rounded-lg">
            {Math.floor(workshop.durationMinutes / 60)}h {workshop.durationMinutes % 60 > 0 ? `${workshop.durationMinutes % 60}m` : ''}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-8 flex-1 flex flex-col">
        {/* Date/Time */}
        <div className="flex items-center gap-4 text-body-sm text-brand-accent">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
            </svg>
            {formatDate(workshop.scheduledAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {formatTime(workshop.scheduledAt)} {workshop.timezone}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-body-xl font-semibold text-brand-text mt-3 line-clamp-2">
          {workshop.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center gap-3 mt-4">
          <Avatar src={workshop.instructor.avatar} alt={workshop.instructor.name} size={32} />
          <div>
            <p className="text-body-sm text-brand-text font-medium">{workshop.instructor.name}</p>
            <p className="text-body-sm text-brand-muted">{workshop.instructor.role}</p>
          </div>
        </div>

        {/* Topic pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {workshop.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-label-sm text-brand-muted bg-brand-surface border border-brand-border px-2.5 py-1 rounded-lg"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Seats */}
        {(workshop.status === 'upcoming' || workshop.status === 'sold-out') && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <p className="text-body-sm text-brand-muted">
                {workshop.status === 'sold-out'
                  ? 'Fully booked'
                  : `${spotsLeft} spots left`}
              </p>
              <p className="text-label-sm text-brand-muted">{fillPercent}%</p>
            </div>
            <div className="h-1.5 bg-brand-border rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all',
                  fillPercent >= 90
                    ? 'bg-red-400'
                    : fillPercent >= 70
                    ? 'bg-yellow-400'
                    : 'bg-brand-accent',
                )}
                style={{ width: `${fillPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-brand-border p-8 pt-6 flex justify-between items-center">
        <div>
          {workshop.originalPrice && workshop.price > 0 && (
            <p className="text-body-sm text-brand-muted line-through">
              ₹{workshop.originalPrice.toLocaleString()}
            </p>
          )}
          {workshop.price === 0 ? (
            <p className="text-body-xl font-bold text-brand-highlight">Free</p>
          ) : (
            <p className="text-display-sm font-bold text-brand-text">
              ₹{workshop.price.toLocaleString()}
            </p>
          )}
        </div>

        {workshop.status === 'recording-available' ? (
          <Link href={workshop.recordingLink || `/workshops/${workshop.slug}`}>
            <Button variant="outline" size="sm">
              Watch Recording
            </Button>
          </Link>
        ) : workshop.status === 'sold-out' ? (
          <Button variant="ghost" size="sm" disabled>
            Sold Out
          </Button>
        ) : (
          <Link href={`/workshops/${workshop.slug}`}>
            <Button variant="gradient" size="sm">
              Register
            </Button>
          </Link>
        )}
      </div>
    </GlassCard>
  )
}
