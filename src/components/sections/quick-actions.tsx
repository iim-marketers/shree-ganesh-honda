import { BikeIcon, CreditCardIcon, IndianRupeeIcon, WrenchIcon, type LucideIcon } from "lucide-react"

import { Container } from "@/components/shared/container"
import { EnquiryLink } from "@/components/shared/enquiry-link"
import type { EnquiryType } from "@/lib/enquiry"

type QuickAction = {
  type: EnquiryType
  title: string
  subtitle: string
  icon: LucideIcon
}

const QUICK_ACTIONS: QuickAction[] = [
  { type: "Test Ride", title: "Book a Test Ride", subtitle: "Ride before you buy", icon: BikeIcon },
  { type: "Price Quote", title: "Get On-Road Price", subtitle: "Latest price & offers", icon: IndianRupeeIcon },
  { type: "Service Booking", title: "Book a Service", subtitle: "Honda-trained technicians", icon: WrenchIcon },
  { type: "Finance", title: "Finance & EMI", subtitle: "Easy ownership plans", icon: CreditCardIcon },
]

export function QuickActions() {
  return (
    <div className="bg-primary text-primary-foreground">
      <Container className="grid grid-cols-2 sm:grid-cols-4">
        {QUICK_ACTIONS.map(({ type, title, subtitle, icon: Icon }) => (
          <EnquiryLink
            key={type}
            type={type}
            className="flex items-center gap-3 border-white/20 px-3.5 py-4 text-sm font-semibold transition-colors not-last:border-r max-sm:border-b max-sm:even:border-r-0 hover:bg-primary-hover sm:px-4.5 sm:py-5 sm:text-base"
          >
            <Icon className="size-7 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <span>
              {title}
              <small className="block text-[13px] font-normal opacity-85">{subtitle}</small>
            </span>
          </EnquiryLink>
        ))}
      </Container>
    </div>
  )
}
