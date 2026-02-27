import Link from 'next/link'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'

const pricingCards = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 013.741-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
    iconColor: 'text-brand-accent',
    iconBg: 'bg-brand-accent/10',
    title: 'Self-Paced Courses',
    description:
      'Buy a course once and get lifetime access. Watch at your pace, revisit anytime. All future updates to the course are included at no extra cost.',
    priceRange: '₹499 – ₹2,999',
    priceLabel: 'per course',
    tag: 'Some courses are free',
    tagColor: 'text-brand-highlight',
    href: '/courses',
    buttonLabel: 'Browse Courses',
    featured: true,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    iconColor: 'text-brand-highlight',
    iconBg: 'bg-brand-highlight/10',
    title: 'Live Workshops',
    description:
      'Register for a single session. Attend live, ask questions, and get the recording + all resources within 24 hours of the session.',
    priceRange: '₹299 – ₹1,499',
    priceLabel: 'per workshop',
    tag: 'Free workshops every month',
    tagColor: 'text-brand-highlight',
    href: '/workshops',
    buttonLabel: 'See Workshops',
    featured: false,
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    iconColor: 'text-brand-muted/60',
    iconBg: 'bg-brand-surface',
    title: 'Bundles',
    description:
      'Topic-specific course packs at a significant discount. Save more when you learn a full stack. Launching soon.',
    priceRange: 'Coming Soon',
    priceLabel: '',
    tag: 'Join the waitlist',
    tagColor: 'text-brand-muted',
    href: '/contact',
    buttonLabel: 'Join Waitlist',
    featured: false,
    muted: true,
  },
]

export function HowPricingWorks() {
  return (
    <section className="py-20" aria-labelledby="how-pricing-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="Simple, transparent"
          highlight="per-item pricing"
          subtitle="You pick exactly what you want to learn. Pay once, own it forever. No surprises on your bill."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pricingCards.map((card) => (
            <GlassCard
              key={card.title}
              className={card.muted ? 'opacity-70' : card.featured ? 'border-brand-accent/30' : ''}
            >
              <div className={`w-16 h-16 rounded-2xl ${card.iconBg} flex items-center justify-center ${card.iconColor} mb-6`}>
                {card.icon}
              </div>

              <h3 className="text-body-xl font-bold text-brand-text">{card.title}</h3>
              <p className="mt-3 text-body-md text-brand-muted leading-relaxed">{card.description}</p>

              <div className="mt-6 p-4 rounded-xl bg-brand-bg/50 border border-brand-border">
                {card.priceRange !== 'Coming Soon' ? (
                  <>
                    <p className="text-display-sm font-bold text-brand-text">{card.priceRange}</p>
                    <p className="text-body-sm text-brand-muted">{card.priceLabel}</p>
                  </>
                ) : (
                  <p className="text-body-xl font-semibold text-brand-muted">{card.priceRange}</p>
                )}
                <p className={`mt-2 text-body-sm font-medium ${card.tagColor}`}>✓ {card.tag}</p>
              </div>

              <div className="mt-6">
                <Link href={card.href}>
                  <Button variant={card.muted ? 'ghost' : 'outline'} size="sm" className="w-full">
                    {card.buttonLabel}
                  </Button>
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
