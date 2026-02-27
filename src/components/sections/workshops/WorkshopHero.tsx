import { GradientText } from '@/components/ui/GradientText'

export function WorkshopHero() {
  return (
    <section className="pt-32 pb-16" aria-labelledby="workshops-hero-heading">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-label-sm text-brand-accent uppercase tracking-widest mb-4">LIVE WORKSHOPS</p>
        <h1 id="workshops-hero-heading" className="text-display-md font-bold text-brand-text">
          Learn live,{' '}
          <GradientText>ask in real time</GradientText>
        </h1>
        <p className="mt-4 text-body-xl text-brand-muted max-w-2xl mx-auto">
          Interactive sessions where you code alongside the instructor. Every workshop includes a recording and all resources.
        </p>
      </div>
    </section>
  )
}
