import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'

const courseIncludes = [
  { title: 'Lifetime access to all lessons', desc: 'Watch at your own pace, revisit anytime' },
  { title: 'Downloadable resources & code', desc: 'All starter files and final project code' },
  { title: 'Certificate of completion', desc: 'Shareable on LinkedIn and your portfolio' },
  { title: 'Free updates when content is revised', desc: 'Always up to date, at no extra cost' },
  { title: 'Community discussion threads', desc: 'Ask questions, help others, build connections' },
]

const workshopIncludes = [
  { title: 'Live session access (interactive)', desc: 'Ask questions, follow along in real time' },
  { title: 'Q&A with instructor', desc: 'Get your specific questions answered live' },
  { title: 'Recording (available 24h after)', desc: 'Rewatch as many times as you need' },
  { title: 'Workshop resources & code', desc: 'All code and materials shared post-session' },
  { title: 'Certificate of completion', desc: 'Shareable certificate for attendance' },
]

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  )
}

export function WhatsIncluded() {
  return (
    <section className="py-20 bg-brand-surface/20 border-y border-brand-border" aria-labelledby="included-heading">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="WHAT'S INCLUDED"
          title="Everything you need"
          highlight="to succeed"
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <GlassCard>
            <h3 className="text-body-xl font-bold text-brand-text mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center text-brand-accent text-label-sm font-bold">C</span>
              Course Purchase
            </h3>
            <ul className="space-y-5">
              {courseIncludes.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <CheckIcon />
                  <div>
                    <p className="text-body-md font-medium text-brand-text">{item.title}</p>
                    <p className="text-body-sm text-brand-muted mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard>
            <h3 className="text-body-xl font-bold text-brand-text mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-brand-highlight/10 flex items-center justify-center text-brand-highlight text-label-sm font-bold">W</span>
              Workshop Registration
            </h3>
            <ul className="space-y-5">
              {workshopIncludes.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <CheckIcon />
                  <div>
                    <p className="text-body-md font-medium text-brand-text">{item.title}</p>
                    <p className="text-body-sm text-brand-muted mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
