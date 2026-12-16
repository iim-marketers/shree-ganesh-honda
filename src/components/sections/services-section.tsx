import { CogIcon, CreditCardIcon, StarIcon, WrenchIcon, type LucideIcon } from "lucide-react"

import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

type Service = {
  title: string
  description: string
  icon: LucideIcon
}

const SERVICES: Service[] = [
  {
    title: "Authorised Dealer",
    description: "Genuine Honda motorcycles and scooters with full manufacturer warranty.",
    icon: StarIcon,
  },
  {
    title: "Service Centre",
    description: "Periodic maintenance and repairs by Honda-trained technicians.",
    icon: WrenchIcon,
  },
  {
    title: "Genuine Parts",
    description: "Honda Genuine Parts, accessories and lubricants for your ride.",
    icon: CogIcon,
  },
  {
    title: "Finance & Insurance",
    description: "Help with loans, EMI options, insurance and registration paperwork.",
    icon: CreditCardIcon,
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 py-13 sm:py-18">
      <Container>
        <Reveal className="mb-8">
          <SectionHeading
            eyebrow="Why Shree Ganesh Honda"
            title="Sales. Service. Support."
            description="Domjur's only authorised Honda two-wheeler dealer – from your first test ride to every service after."
          />
        </Reveal>

        <div className="grid gap-5.5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ title, description, icon: Icon }) => (
            <Reveal
              key={title}
              className="rounded-lg border px-6 py-7 transition-[opacity,translate,border-color,box-shadow] hover:border-primary hover:shadow-[0_10px_24px_rgba(204,0,0,0.08)]"
            >
              <div className="mb-4.5 flex size-13 items-center justify-center rounded-full bg-red-50">
                <Icon className="size-6.5 text-primary" strokeWidth={1.7} aria-hidden="true" />
              </div>
              <h3 className="mb-1.5 font-heading text-[22px] font-bold uppercase">{title}</h3>
              <p className="text-[15px] text-muted-foreground">{description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
