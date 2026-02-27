import { GradientText } from '@/components/ui/GradientText'

export function CourseHero() {
  return (
    <section className="pt-32 pb-16" aria-labelledby="courses-hero-heading">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-label-sm text-brand-accent uppercase tracking-widest mb-4">COURSES</p>
        <h1 id="courses-hero-heading" className="text-display-md font-bold text-brand-text">
          Learn to build{' '}
          <GradientText>production apps</GradientText>
        </h1>
        <p className="mt-4 text-body-xl text-brand-muted max-w-2xl mx-auto">
          Structured, project-based courses taught by engineers with real production experience. Buy once, learn at your pace.
        </p>
      </div>
    </section>
  )
}
