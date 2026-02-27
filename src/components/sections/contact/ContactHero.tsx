import { GradientText } from '@/components/ui/GradientText'

export function ContactHero() {
  return (
    <section className="pt-32 pb-16" aria-labelledby="contact-hero-heading">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-label-sm text-brand-accent uppercase tracking-widest mb-4">CONTACT</p>
        <h1 id="contact-hero-heading" className="text-display-md font-bold text-brand-text">
          Get in{' '}
          <GradientText>touch</GradientText>
        </h1>
        <p className="mt-4 text-body-xl text-brand-muted max-w-2xl mx-auto">
          Have a question about a course, want team pricing, or just want to say hello? We respond within 24 hours.
        </p>
      </div>
    </section>
  )
}
