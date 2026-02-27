import Link from 'next/link'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { CourseCard } from '@/components/cards/CourseCard'
import { featuredCourses } from '@/lib/data/courses'

export function FeaturedCourses() {
  return (
    <section className="py-32" aria-labelledby="featured-courses-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="COURSES"
          title="Learn by building"
          highlight="real projects"
          subtitle="Structured courses that go deep — not just surface-level tutorials. Every course ships a real, deployable project."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {featuredCourses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} featured />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/courses">
            <Button variant="outline" size="lg">
              View All Courses
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
