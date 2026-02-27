import { SectionHeading } from '@/components/ui/SectionHeading'
import { TestimonialCard } from '@/components/cards/TestimonialCard'
import { testimonials } from '@/lib/data/testimonials'

export function Testimonials() {
  return (
    <section className="py-32" aria-labelledby="testimonials-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="TESTIMONIALS"
          title="Developers who"
          highlight="levelled up"
          subtitle="Real outcomes from real students. Not cherry-picked — these are from the latest cohorts."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
