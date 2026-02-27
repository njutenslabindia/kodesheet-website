import Link from 'next/link'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { WorkshopCard } from '@/components/cards/WorkshopCard'
import { featuredWorkshops } from '@/lib/data/workshops'

export function WorkshopPreview() {
  return (
    <section className="py-32 bg-brand-surface/20" aria-labelledby="workshops-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="LIVE WORKSHOPS"
          title="Learn live with"
          highlight="expert instructors"
          subtitle="Interactive sessions with real Q&A, live coding, and recordings for later. Register once, keep the content forever."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredWorkshops.slice(0, 3).map((workshop, index) => (
            <WorkshopCard key={workshop.id} workshop={workshop} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/workshops">
            <Button variant="outline" size="lg">
              See All Workshops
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
