import { GlassCard } from '@/components/ui/GlassCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

const benefits = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: 'Live & Interactive',
    description: 'Ask questions in real time. Get answers directly from the instructor during the session.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75.125a1.125 1.125 0 01-1.125 1.125H1.5m0 0a1.125 1.125 0 001.125-1.125M1.5 19.5V4.875c0-.621.504-1.125 1.125-1.125h1.5M6 18.375V4.875M6 4.875C6 4.254 6.504 3.75 7.125 3.75h1.5c.621 0 1.125.504 1.125 1.125M6 4.875H4.875M9.75 4.875v13.5M9.75 4.875h4.5M9.75 18.375h4.5M14.25 4.875h1.5c.621 0 1.125.504 1.125 1.125v13.5M14.25 4.875C14.25 4.254 14.754 3.75 15.375 3.75h1.5M14.25 18.375c0 .621.504 1.125 1.125 1.125h1.5M18 4.875h1.5c.621 0 1.125.504 1.125 1.125v13.5M18 4.875C18 4.254 18.504 3.75 19.125 3.75h1.5" />
      </svg>
    ),
    title: 'Recording Included',
    description: 'Miss a section? Rewatch at your pace. Recording is shared within 24 hours of the session.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
      </svg>
    ),
    title: 'Resources & Code',
    description: 'All code, slides, and resources shared after the session. Download and keep forever.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 013.741-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
    title: 'Certificate',
    description: 'Earn a shareable certificate of attendance to add to your LinkedIn and portfolio.',
  },
]

export function WorkshopBenefits() {
  return (
    <section className="py-20 bg-brand-surface/20 border-y border-brand-border" aria-labelledby="workshop-benefits-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="WHAT YOU GET"
          title="Everything you need"
          highlight="to learn fast"
        />
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <GlassCard key={benefit.title} style={{ animationDelay: `${index * 75}ms` } as React.CSSProperties}>
              <div className="w-12 h-12 rounded-xl bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-body-xl font-semibold text-brand-text">{benefit.title}</h3>
              <p className="mt-3 text-body-sm text-brand-muted leading-relaxed">{benefit.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
