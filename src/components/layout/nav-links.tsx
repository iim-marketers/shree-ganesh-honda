"use client"

import { usePathname } from "next/navigation"

import { resolveHref, SiteLink } from "@/components/shared/site-link"
import { NAV_LINKS, type NavLink } from "@/lib/site"
import { cn } from "@/lib/utils"

type NavLinksProps = {
  className?: string
  linkClassName?: string
  onNavigate?: () => void
  renderItem?: (item: NavLink) => React.ReactNode
}

export function NavLinks({ className, linkClassName, onNavigate, renderItem }: NavLinksProps) {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className={className}>
      {NAV_LINKS.map((item) => {
        const { path, hash } = resolveHref(item.href, pathname)
        const current = !hash && path === pathname

        return (
          <SiteLink
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            aria-current={current ? "page" : undefined}
            className={cn(
              "font-semibold tracking-[0.03em] whitespace-nowrap uppercase",
              linkClassName,
            )}
          >
            {renderItem ? renderItem(item) : item.label}
          </SiteLink>
        )
      })}
    </nav>
  )
}
