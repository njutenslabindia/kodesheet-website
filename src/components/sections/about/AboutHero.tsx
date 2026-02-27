import { GradientText } from '@/components/ui/GradientText'

export function AboutHero() {
  return (
    <section className="pt-32 pb-16" aria-labelledby="about-hero-heading">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-label-sm text-brand-accent uppercase tracking-widest mb-4">ABOUT US</p>
        <h1 id="about-hero-heading" className="text-display-md font-bold text-brand-text">
          Built by engineers,{' '}
          <GradientText>for engineers</GradientText>
        </h1>
        <p className="mt-4 text-body-xl text-brand-muted max-w-2xl mx-auto">
          We started Kodesheet because we were tired of courses that taught theory without production experience. Every instructor here has shipped real software at scale.
        </p>
      </div>
    </section>
  )
}
