import { FloatingActions } from "@/components/layout/floating-actions"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { TopBar } from "@/components/layout/top-bar"
import { ModelDialog } from "@/components/models/model-dialog"
import { ShowroomProvider } from "@/components/providers/showroom-provider"
import { EnquirySection } from "@/components/sections/enquiry-section"
import { HeroCarousel } from "@/components/sections/hero-carousel"
import { QuickActions } from "@/components/sections/quick-actions"
import { RangeSection } from "@/components/sections/range-section"
import { ServicesSection } from "@/components/sections/services-section"
import { SpotlightSection } from "@/components/sections/spotlight-section"
import { VisitSection } from "@/components/sections/visit-section"

export default function HomePage() {
  return (
    <ShowroomProvider>
      <TopBar />
      <SiteHeader />
      <main id="top">
        <HeroCarousel />
        <QuickActions />
        <RangeSection />
        <SpotlightSection />
        <ServicesSection />
        <EnquirySection />
        <VisitSection />
      </main>
      <SiteFooter />
      <FloatingActions />
      <ModelDialog />
    </ShowroomProvider>
  )
}
