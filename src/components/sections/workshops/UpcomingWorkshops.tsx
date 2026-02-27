import { WorkshopCard } from '@/components/cards/WorkshopCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { Workshop } from '@/lib/types/workshop'

interface UpcomingWorkshopsProps {
  workshops: Workshop[]
}

export function UpcomingWorkshops({ workshops }: UpcomingWorkshopsProps) {
  return (
    <section className="pb-20" aria-labelledby="upcoming-workshops-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="UPCOMING"
          title="Register before"
          highlight="spots fill up"
          subtitle="Live interactive sessions with limited seats. Register early — recordings available for all attendees."
          align="left"
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workshops.map((workshop, index) => (
            <WorkshopCard key={workshop.id} workshop={workshop} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
