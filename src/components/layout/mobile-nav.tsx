"use client"

import { useState } from "react"
import { MenuIcon } from "lucide-react"

import { NavLinks } from "@/components/layout/nav-links"
import { EnquiryLink } from "@/components/shared/enquiry-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { SITE } from "@/lib/site"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" aria-label="Open menu" className="lg:hidden">
          <MenuIcon className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetHeader className="border-b">
          <SheetTitle className="font-heading text-xl font-bold uppercase">{SITE.name}</SheetTitle>
          <SheetDescription>{SITE.tagline}</SheetDescription>
        </SheetHeader>
        <NavLinks
          onNavigate={close}
          className="flex flex-col"
          linkClassName="px-6 py-3.5 text-[15px] hover:bg-muted aria-[current=page]:text-primary"
        />
        <div className="mt-auto p-4">
          <Button asChild size="pill" className="w-full">
            <EnquiryLink type="Test Ride" onClick={close}>
              Book a Test Ride
            </EnquiryLink>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
