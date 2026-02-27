'use client'

import { useState } from 'react'
import { CourseFilters } from './CourseFilters'
import { CourseCard } from '@/components/cards/CourseCard'
import type { Course } from '@/lib/types/course'

interface CourseGridProps {
  courses: Course[]
}

export function CourseGrid({ courses }: CourseGridProps) {
  const [category, setCategory] = useState('all')
  const [level, setLevel] = useState('all')

  const filtered = courses.filter((c) => {
    const categoryMatch = category === 'all' || c.category === category
    const levelMatch = level === 'all' || c.level === level
    return categoryMatch && levelMatch
  })

  return (
    <section className="pb-32">
      <div className="max-w-6xl mx-auto px-6">
        <CourseFilters onCategoryChange={setCategory} onLevelChange={setLevel} />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-20 text-center">
            <p className="text-body-xl text-brand-muted">No courses match your filters.</p>
            <p className="text-body-sm text-brand-muted/60 mt-2">Try a different category or level.</p>
          </div>
        )}
      </div>
    </section>
  )
}
