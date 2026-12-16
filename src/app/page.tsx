import { EnquirySection } from "@/components/sections/enquiry-section"
import { HeroCarousel } from "@/components/sections/hero-carousel"
import { QuickActions } from "@/components/sections/quick-actions"
import { RangeSection } from "@/components/sections/range-section"
import { ServicesSection } from "@/components/sections/services-section"
import { SpotlightSection } from "@/components/sections/spotlight-section"
import { VisitSection } from "@/components/sections/visit-section"

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <QuickActions />
      <RangeSection />
      <SpotlightSection />
      <ServicesSection />
      <EnquirySection />
      <VisitSection />
    </>
  )
}
