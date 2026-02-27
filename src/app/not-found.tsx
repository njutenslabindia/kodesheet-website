import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { GlowOrb } from '@/components/effects/GlowOrb'
import { GradientText } from '@/components/ui/GradientText'

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <GlowOrb
        color="accent"
        size="xl"
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        opacity={15}
      />
      <div className="relative text-center px-6 max-w-2xl mx-auto">
        <p className="text-[8rem] font-black leading-none text-brand-border">404</p>
        <h1 className="text-display-sm font-bold text-brand-text mt-4">
          Page not found
        </h1>
        <p className="mt-4 text-body-lg text-brand-muted max-w-md mx-auto">
          The page you are looking for does not exist or has been moved. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link href="/">
            <Button variant="gradient" size="lg">
              Back to Home
            </Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline" size="lg">
              Browse Courses
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
