import type { Metadata } from 'next'
import { WorkshopHero } from '@/components/sections/workshops/WorkshopHero'
import { UpcomingWorkshops } from '@/components/sections/workshops/UpcomingWorkshops'
import { WorkshopBenefits } from '@/components/sections/workshops/WorkshopBenefits'
import { WorkshopCard } from '@/components/cards/WorkshopCard'
import { workshops } from '@/lib/data/workshops'

export const metadata: Metadata = {
  title: 'Live Workshops',
  description: 'Interactive live workshops with expert instructors. Register once, includes recording and resources.',
}

export default function WorkshopsPage() {
  const upcoming = workshops.filter((w) => w.status === 'upcoming' || w.status === 'live-now')
  const recorded = workshops.filter((w) => w.status === 'recording-available')

  return (
    <>
      <WorkshopHero />
      <div className="py-16">
        <UpcomingWorkshops workshops={upcoming} />
        {recorded.length > 0 && (
          <div className="mt-20 max-w-6xl mx-auto px-6">
            <h2 className="text-display-sm font-bold text-brand-text mb-10">
              Available Recordings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recorded.map((workshop, index) => (
                <WorkshopCard key={workshop.id} workshop={workshop} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
      <WorkshopBenefits />
    </>
  )
}
