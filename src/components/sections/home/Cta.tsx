import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { GlowOrb } from '@/components/effects/GlowOrb'
import { GradientText } from '@/components/ui/GradientText'

export function Cta() {
  return (
    <section className="py-32 relative overflow-hidden" aria-labelledby="cta-heading">
      <GlowOrb
        color="accent"
        size="xl"
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        opacity={15}
      />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <p className="text-label-sm text-brand-accent uppercase tracking-widest mb-4">
          GET STARTED TODAY
        </p>
        <h2 className="text-display-md font-bold text-brand-text max-w-3xl mx-auto text-balance">
          Your next job title starts with{' '}
          <GradientText>one good course.</GradientText>
        </h2>
        <p className="mt-6 text-body-xl text-brand-muted max-w-xl mx-auto">
          No subscriptions. No commitments. Pick a course, pay once, and start learning today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link href="/courses">
            <Button variant="gradient" size="lg">
              Browse Courses
            </Button>
          </Link>
          <Link href="/workshops">
            <Button variant="outline" size="lg">
              Join a Live Workshop
            </Button>
          </Link>
        </div>

        <p className="mt-8 text-body-sm text-brand-muted">
          Free courses available. No credit card required to browse.
        </p>
      </div>
    </section>
  )
}
