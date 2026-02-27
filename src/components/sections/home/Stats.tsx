import { StatCard } from '@/components/cards/StatCard'

const stats = [
  { value: '50K+', label: 'Students Enrolled', description: 'Across all courses and workshops' },
  { value: '40+', label: 'Courses Available', description: 'Updated regularly with new content' },
  { value: '4.9★', label: 'Average Rating', description: 'From 18,000+ verified reviews' },
  { value: '₹0', label: 'Subscription Cost', description: 'Pay once per course, own forever' },
]

export function Stats() {
  return (
    <section className="py-20 bg-brand-surface/30 border-y border-brand-border" aria-label="Kodesheet by the numbers">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              description={stat.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
