"use client"

import { useShowroom } from "@/components/providers/showroom-provider"
import { SectionLink } from "@/components/shared/section-link"
import { NAV_LINKS } from "@/lib/site"
import { cn } from "@/lib/utils"

type NavLinksProps = {
  className?: string
  linkClassName?: string
  onNavigate?: () => void
}

export function NavLinks({ className, linkClassName, onNavigate }: NavLinksProps) {
  const { setFilter } = useShowroom()

  return (
    <nav aria-label="Main" className={className}>
      {NAV_LINKS.map((item) => (
        <SectionLink
          key={item.label}
          href={item.href}
          onClick={() => {
            if (item.filter) setFilter(item.filter)
            onNavigate?.()
          }}
          className={cn(
            "font-semibold tracking-[0.03em] whitespace-nowrap uppercase",
            linkClassName,
          )}
        >
          {item.label}
        </SectionLink>
      ))}
    </nav>
  )
}
