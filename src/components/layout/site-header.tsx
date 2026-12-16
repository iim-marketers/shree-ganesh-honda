"use client"

import { Brand } from "@/components/layout/brand"
import { MobileNav } from "@/components/layout/mobile-nav"
import { NavLinks } from "@/components/layout/nav-links"
import { Container } from "@/components/shared/container"
import { EnquiryLink } from "@/components/shared/enquiry-link"
import { Button } from "@/components/ui/button"
import { useIsScrolled } from "@/hooks/use-is-scrolled"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const scrolled = useIsScrolled()

  return (
    <header
      data-site-header
      className={cn(
        "sticky top-0 z-40 border-b bg-background transition-shadow",
        scrolled && "shadow-[0_4px_18px_rgba(0,0,0,0.08)]",
      )}
    >
      <Container className="flex h-19 items-center justify-between gap-3 sm:gap-6">
        <Brand preload />
        <NavLinks
          className="hidden items-center gap-1 lg:flex"
          linkClassName={cn(
            "relative px-2.5 py-2.5 text-sm xl:px-3 xl:text-[15px]",
            "after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
          )}
        />
        <Button asChild size="pill" className="hidden lg:inline-flex">
          <EnquiryLink type="Test Ride">Book a Test Ride</EnquiryLink>
        </Button>
        <MobileNav />
      </Container>
    </header>
  )
}
