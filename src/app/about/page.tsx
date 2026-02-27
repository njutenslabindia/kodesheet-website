import type { Metadata } from 'next'
import { AboutHero } from '@/components/sections/about/AboutHero'
import { Mission } from '@/components/sections/about/Mission'
import { Team } from '@/components/sections/about/Team'
import { Cta } from '@/components/sections/home/Cta'

export const metadata: Metadata = {
  title: 'About',
  description: 'Kodesheet was built by engineers who wanted to create the courses they wished had existed.',
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Mission />
      <Team />
      <Cta />
    </>
  )
}
