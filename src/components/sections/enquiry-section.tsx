import { MapPinIcon, MessageCircleIcon, PhoneIcon, type LucideIcon } from "lucide-react"

import { EnquiryForm } from "@/components/enquiry/enquiry-form"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { PHONES, WHATSAPP_URL } from "@/lib/site"

type ContactItem = {
  icon: LucideIcon
  title: string
  detail: string
  href?: string
  external?: boolean
}

const CONTACT_ITEMS: ContactItem[] = [
  { icon: PhoneIcon, title: PHONES.landline.display, detail: "Showroom landline", href: PHONES.landline.href },
  {
    icon: MessageCircleIcon,
    title: PHONES.mobile.display,
    detail: "Call or WhatsApp",
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: MapPinIcon,
    title: "Howrah Amta Road, Domjur",
    detail: "Near Domjur B.D.O., beside Shree Ganesh Electronics, Howrah – 711405",
  },
]

function ContactRow({ icon: Icon, title, detail, href, external }: ContactItem) {
  const content = (
    <>
      <Icon className="mt-0.5 size-5.5 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
      <span>
        <b className="block text-lg">{title}</b>
        <small className="text-sm text-neutral-400">{detail}</small>
      </span>
    </>
  )
  const className = "flex items-start gap-3.5"

  if (!href) return <div className={className}>{content}</div>

  return (
    <a
      href={href}
      className={className}
      {...(external && { target: "_blank", rel: "noopener" })}
    >
      {content}
    </a>
  )
}

export function EnquirySection() {
  return (
    <section
      id="enquire"
      className="relative scroll-mt-20 overflow-hidden bg-linear-[110deg] from-ink from-55% to-neutral-800 py-13 text-white sm:py-18"
    >
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-30 size-130 rounded-full bg-primary opacity-[0.12]"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <SectionHeading
            inverted
            eyebrow="Get in touch"
            title="Ride home in a new Honda"
            description="Tell us which model you like. We'll get back to you with the on-road price, colour availability and a test-ride slot."
          />
          <div className="mt-7 grid gap-4">
            {CONTACT_ITEMS.map((item) => (
              <ContactRow key={item.title} {...item} />
            ))}
          </div>
        </Reveal>
        <Reveal>
          <EnquiryForm />
        </Reveal>
      </Container>
    </section>
  )
}
