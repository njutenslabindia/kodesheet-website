import type { Metadata } from 'next'
import { CourseHero } from '@/components/sections/courses/CourseHero'
import { CourseGrid } from '@/components/sections/courses/CourseGrid'
import { courses } from '@/lib/data/courses'

export const metadata: Metadata = {
  title: 'Courses',
  description: 'Browse all self-paced courses. Pay once, get lifetime access. No subscriptions.',
}

export default function CoursesPage() {
  return (
    <>
      <CourseHero />
      <CourseGrid courses={courses} />
    </>
  )
}
