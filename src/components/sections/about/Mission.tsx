import { GlassCard } from '@/components/ui/GlassCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

const values = [
  {
    icon: '🎯',
    title: 'Practical over theoretical',
    description:
      'Every lesson connects directly to something you will use on the job. We skip the academic fluff and get straight to real-world application.',
  },
  {
    icon: '💸',
    title: 'Fair, transparent pricing',
    description:
      'No subscriptions trapping you into monthly payments. Pay once for what you need, own it forever. We think that is just better.',
  },
  {
    icon: '🚀',
    title: 'Ship real things',
    description:
      'Our projects are deployed, live, and portfolio-worthy. You leave every course with something you can show, not just watch.',
  },
  {
    icon: '🤝',
    title: 'Community-first',
    description:
      'Learning alone is hard. We have built discussion threads, live Q&As, and peer communities into every course and workshop.',
  },
]

export function Mission() {
  return (
    <section className="py-20 bg-brand-surface/20 border-y border-brand-border" aria-labelledby="mission-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="OUR MISSION"
          title="Learning that actually"
          highlight="moves your career"
          subtitle="We measure success not by completion rates, but by whether our students get hired, promoted, or shipped something they are proud of."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <GlassCard key={value.title} style={{ animationDelay: `${index * 75}ms` } as React.CSSProperties}>
              <span className="text-3xl" role="img" aria-label={value.title}>{value.icon}</span>
              <h3 className="mt-4 text-body-xl font-semibold text-brand-text">{value.title}</h3>
              <p className="mt-3 text-body-md text-brand-muted leading-relaxed">{value.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
