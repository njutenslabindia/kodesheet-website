import { Hero } from '@/components/sections/home/Hero'
import { TrustBar } from '@/components/sections/home/TrustBar'
import { FeaturedCourses } from '@/components/sections/home/FeaturedCourses'
import { WorkshopPreview } from '@/components/sections/home/WorkshopPreview'
import { HowItWorks } from '@/components/sections/home/HowItWorks'
import { Stats } from '@/components/sections/home/Stats'
import { Testimonials } from '@/components/sections/home/Testimonials'
import { Cta } from '@/components/sections/home/Cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedCourses />
      <WorkshopPreview />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <Cta />
    </>
  )
}
