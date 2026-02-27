import type { Metadata } from 'next'
import { PricingHero } from '@/components/sections/pricing/PricingHero'
import { HowPricingWorks } from '@/components/sections/pricing/HowPricingWorks'
import { WhatsIncluded } from '@/components/sections/pricing/WhatsIncluded'
import { PricingFaq } from '@/components/sections/pricing/PricingFaq'
import { Cta } from '@/components/sections/home/Cta'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Pay once per course or workshop. No subscriptions, no recurring fees. Lifetime access included.',
}

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <HowPricingWorks />
      <WhatsIncluded />
      <PricingFaq />
      <Cta />
    </>
  )
}
