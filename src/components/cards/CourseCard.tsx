import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Rating } from '@/components/ui/Rating'
import { GlassCard } from '@/components/ui/GlassCard'
import { cn } from '@/lib/utils/cn'
import type { Course } from '@/lib/types/course'

const levelColors = {
  beginner: 'accent',
  intermediate: 'warning',
  advanced: 'live',
} as const

const statusLabels = {
  new: 'New',
  bestseller: 'Bestseller',
  updated: 'Updated',
} as const

const categoryLabels: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  fullstack: 'Full-Stack',
  devops: 'DevOps',
  'ai-ml': 'AI & ML',
  mobile: 'Mobile',
}

interface CourseCardProps {
  course: Course
  index?: number
  featured?: boolean
}

export function CourseCard({ course, index = 0, featured = false }: CourseCardProps) {
  return (
    <GlassCard
      noPadding
      className={cn(
        'overflow-hidden flex flex-col',
        featured && 'border-brand-accent/20',
        `animate-fade-in-up`,
      )}
      style={{ animationDelay: `${index * 75}ms`, animationFillMode: 'both' } as React.CSSProperties}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-t-2xl overflow-hidden">
        <Image
          src={course.thumbnail}
          alt={course.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Level badge — top left */}
        <div className="absolute top-3 left-3">
          <Badge variant={levelColors[course.level]}>
            {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
          </Badge>
        </div>

        {/* Status badge — top right */}
        <div className="absolute top-3 right-3">
          {course.status === 'bestseller' && (
            <Badge variant="highlight">{statusLabels[course.status]}</Badge>
          )}
          {course.status === 'new' && (
            <Badge variant="success">{statusLabels[course.status]}</Badge>
          )}
          {course.status === 'updated' && (
            <Badge variant="default">{statusLabels[course.status]}</Badge>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-8 flex-1 flex flex-col">
        {/* Category */}
        <p className="text-label-sm text-brand-accent uppercase tracking-wider">
          {categoryLabels[course.category]}
        </p>

        {/* Title */}
        <h3 className="text-body-xl font-semibold text-brand-text mt-2 line-clamp-2 flex-1">
          {course.title}
        </h3>

        {/* Instructor + Rating */}
        <div className="flex items-center gap-3 mt-4">
          <Avatar src={course.instructor.avatar} alt={course.instructor.name} size={32} />
          <div className="flex-1 min-w-0">
            <p className="text-body-sm text-brand-muted truncate">{course.instructor.name}</p>
          </div>
          <Rating value={course.rating} reviewCount={course.reviewCount} />
        </div>

        {/* Meta */}
        <div className="flex items-center gap-6 mt-4">
          <span className="flex items-center gap-1.5 text-body-sm text-brand-muted">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {course.durationHours}h
          </span>
          <span className="flex items-center gap-1.5 text-body-sm text-brand-muted">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            {course.lessons} lessons
          </span>
          <span className="flex items-center gap-1.5 text-body-sm text-brand-muted">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
            {course.students.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-brand-border p-8 pt-6 flex justify-between items-center">
        <div>
          {course.originalPrice && course.price > 0 && (
            <p className="text-body-sm text-brand-muted line-through">
              ₹{course.originalPrice.toLocaleString()}
            </p>
          )}
          {course.price === 0 ? (
            <p className="text-body-xl font-bold text-brand-highlight">Free</p>
          ) : (
            <p className="text-display-sm font-bold text-brand-text">
              ₹{course.price.toLocaleString()}
            </p>
          )}
        </div>
        <Link href={`/courses/${course.slug}`}>
          <Button variant="outline" size="sm">
            Enroll Now
          </Button>
        </Link>
      </div>
    </GlassCard>
  )
}
