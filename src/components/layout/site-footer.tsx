import Image from "next/image"

import hondaLogoWhite from "@/assets/honda-logo-white.png"
import { CurrentYear } from "@/components/layout/current-year"
import { Container } from "@/components/shared/container"
import { EnquiryLink } from "@/components/shared/enquiry-link"
import { ModelLink } from "@/components/shared/model-link"
import { SectionLink } from "@/components/shared/section-link"
import { getModelsByCategory, type ModelCategory } from "@/lib/models"
import { ADDRESS, SITE } from "@/lib/site"

const linkClass = "hover:text-white"

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h5 className="mb-3.5 text-sm font-semibold tracking-[0.08em] text-white uppercase">
      {children}
    </h5>
  )
}

function ModelList({ title, category }: { title: string; category: ModelCategory }) {
  return (
    <div>
      <FooterHeading>{title}</FooterHeading>
      <ul className="grid gap-2">
        {getModelsByCategory(category).map((model) => (
          <li key={model.id}>
            <ModelLink modelId={model.id} className={linkClass}>
              {model.name}
            </ModelLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-neutral-950 text-sm text-neutral-400">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 pb-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Image src={hondaLogoWhite} alt="Honda" className="mb-4.5 h-6.5 w-auto" />
          <p className="mb-1.5 font-semibold text-white">{SITE.name}</p>
          <p>
            Authorised dealer of Honda Motorcycle &amp; Scooter India Pvt. Ltd.
            <br />
            {ADDRESS.street}, {ADDRESS.locality}
          </p>
        </div>

        <ModelList title="Motorcycles" category="motorcycle" />
        <ModelList title="Scooters" category="scooter" />

        <div>
          <FooterHeading>Quick Links</FooterHeading>
          <ul className="grid gap-2">
            <li>
              <EnquiryLink type="Test Ride" className={linkClass}>
                Book a Test Ride
              </EnquiryLink>
            </li>
            <li>
              <EnquiryLink type="Service Booking" className={linkClass}>
                Book a Service
              </EnquiryLink>
            </li>
            <li>
              <EnquiryLink type="Price Quote" className={linkClass}>
                On-Road Price
              </EnquiryLink>
            </li>
            <li>
              <SectionLink href="#visit" className={linkClass}>
                Directions
              </SectionLink>
            </li>
            <li>
              <a href={SITE.hondaUrl} target="_blank" rel="noopener" className={linkClass}>
                Honda 2Wheelers India ↗
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-wrap justify-between gap-5 border-t border-neutral-800 py-5 text-xs text-neutral-500">
        <span>
          © <CurrentYear /> {SITE.name}, Domjur. Honda, the Wing mark and model names are
          trademarks of Honda Motor Co., Ltd.
        </span>
        <span>
          Products shown may vary from those available. Features and colours may not be part of
          all variants. Specifications as published by Honda 2Wheelers India.
        </span>
      </Container>
    </footer>
  )
}
