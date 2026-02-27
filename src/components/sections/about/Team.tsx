import { SectionHeading } from '@/components/ui/SectionHeading'
import { TeamMemberCard } from '@/components/cards/TeamMemberCard'
import { team } from '@/lib/data/team'

export function Team() {
  return (
    <section className="py-20" aria-labelledby="team-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="THE TEAM"
          title="Engineers who"
          highlight="teach what they ship"
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
