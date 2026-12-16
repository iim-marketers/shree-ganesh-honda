import { PhoneIcon } from "lucide-react"

import { Container } from "@/components/shared/container"
import { PHONES, SITE } from "@/lib/site"

export function TopBar() {
  return (
    <div className="bg-neutral-900 text-[13px] text-neutral-300">
      <Container className="flex min-h-9 flex-wrap items-center justify-center gap-4 sm:justify-between">
        <span className="hidden font-medium sm:inline">{SITE.bengaliTagline}</span>
        <div className="flex items-center gap-4.5">
          {Object.values(PHONES).map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <PhoneIcon className="size-3.5 fill-current" aria-hidden="true" />
              {phone.display}
            </a>
          ))}
        </div>
      </Container>
    </div>
  )
}
