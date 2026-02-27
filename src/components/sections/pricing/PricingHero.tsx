import { GradientText } from '@/components/ui/GradientText'

export function PricingHero() {
  return (
    <section className="pt-32 pb-16" aria-labelledby="pricing-hero-heading">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-label-sm text-brand-accent uppercase tracking-widest mb-4">PRICING</p>
        <h1 id="pricing-hero-heading" className="text-display-md font-bold text-brand-text">
          Pay Once.{' '}
          <GradientText>Learn Forever.</GradientText>
        </h1>
        <p className="mt-4 text-body-xl text-brand-muted max-w-2xl mx-auto">
          Every course and workshop is priced individually. No subscriptions. No recurring charges. Yours to keep.
        </p>
      </div>
    </section>
  )
}
