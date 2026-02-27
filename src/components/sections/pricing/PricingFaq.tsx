'use client'

import { useState } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/utils/cn'

const faqs = [
  {
    q: 'Do prices include taxes?',
    a: 'Prices shown are inclusive of all applicable taxes. For Indian customers, 18% GST is included in the displayed price. No surprises at checkout.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Yes. We offer a 7-day no-questions-asked refund for all courses and workshops, as long as you have not completed more than 30% of the course content. Workshop refunds are available up to 24 hours before the session.',
  },
  {
    q: 'Do courses expire?',
    a: 'Never. Once you purchase a course or workshop recording, you have lifetime access. Watch it in 10 years — it will still be there. Content updates are also included for free.',
  },
  {
    q: 'Are there free resources?',
    a: 'Yes! Several of our courses are completely free (check the "Free" tag in the catalog). We also run at least one free workshop every month. No credit card required to access free content.',
  },
  {
    q: 'Do you offer team or bulk pricing?',
    a: 'Yes, for teams of 5 or more we offer custom pricing. Reach out to us at hello@kodesheet.com with your team size and the courses you are interested in, and we will get back to you within 24 hours.',
  },
]

export function PricingFaq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-20" aria-labelledby="pricing-faq-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions"
          highlight="answered"
        />

        <div className="mt-16 max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.q}
              className="bg-brand-surface/50 border border-brand-border rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className={cn(
                  'w-full flex items-center justify-between p-8 text-left',
                  'focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg',
                  'transition-colors duration-200',
                  open === index ? 'text-brand-text' : 'text-brand-text hover:text-brand-accent',
                )}
                aria-expanded={open === index}
              >
                <span className="text-body-lg font-semibold pr-8">{faq.q}</span>
                <svg
                  className={cn('w-5 h-5 text-brand-muted flex-shrink-0 transition-transform duration-200', open === index && 'rotate-180')}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open === index && (
                <div className="px-8 pb-8">
                  <p className="text-body-md text-brand-muted leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
