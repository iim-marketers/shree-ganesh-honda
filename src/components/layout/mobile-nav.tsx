"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  MapPinIcon,
  MenuIcon,
  MessageCircleIcon,
  MotorbikeIcon,
  PhoneIcon,
  ScooterIcon,
  WrenchIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react";

import { Brand } from "@/components/layout/brand";
import { NavLinks } from "@/components/layout/nav-links";
import { EnquiryLink } from "@/components/shared/enquiry-link";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ADDRESS,
  DIRECTIONS_URL,
  PHONES,
  SITE,
  WHATSAPP_URL,
} from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV_ICONS: Record<string, LucideIcon> = {
  Motorcycles: MotorbikeIcon,
  Scooters: ScooterIcon,
  Services: WrenchIcon,
  "Visit Us": MapPinIcon,
  Contact: MessageCircleIcon,
};

const eyebrowClass =
  "px-5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase";

const contactCardClass =
  "flex items-center gap-3 rounded-lg border bg-background p-3 transition-colors hover:border-foreground/25 active:bg-muted";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          aria-label="Open menu"
          className="-mr-1.5 lg:hidden"
        >
          <MenuIcon className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="gap-0 data-[side=right]:w-full data-[side=right]:max-w-sm"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">
          {SITE.name} – {SITE.tagline}
        </SheetDescription>

        <div className="flex h-19 shrink-0 items-center justify-between gap-3 border-b px-5">
          <Brand onClick={close} />
          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Close menu"
              className="-mr-1.5"
            >
              <XIcon className="size-6" />
            </Button>
          </SheetClose>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* <p className={cn(eyebrowClass, "pt-5 pb-2")}>Menu</p> */}
          <NavLinks
            onNavigate={close}
            className="flex flex-col pt-4 px-2"
            linkClassName={cn(
              "group flex items-center gap-3.5 rounded-lg px-3 py-2.5 transition-colors",
              "hover:bg-muted active:bg-muted aria-[current=page]:text-primary",
            )}
            renderItem={(item) => {
              const Icon = NAV_ICONS[item.label] ?? ChevronRightIcon;
              return (
                <>
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors",
                      "group-hover:bg-background group-aria-[current=page]:bg-primary group-aria-[current=page]:text-primary-foreground",
                    )}
                  >
                    <Icon
                      className="size-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="flex-1 font-heading text-[22px] leading-none font-bold tracking-[0.02em]">
                    {item.label}
                  </span>
                  <ChevronRightIcon
                    className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-aria-[current=page]:text-primary"
                    aria-hidden="true"
                  />
                </>
              );
            }}
          />

          <div className="my-5 border-t" />

          <p className={cn(eyebrowClass, "pb-3")}>Reach the showroom</p>
          <div className="grid grid-cols-2 gap-2.5 px-5">
            <a href={PHONES.mobile.href} className={contactCardClass}>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <PhoneIcon className="size-4 fill-current" aria-hidden="true" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-xs text-muted-foreground">
                  Call us
                </span>
                <span className="block truncate text-sm font-semibold">
                  {PHONES.mobile.display}
                </span>
              </span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className={contactCardClass}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
                <WhatsAppIcon className="size-4.5" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-xs text-muted-foreground">
                  WhatsApp
                </span>
                <span className="block truncate text-sm font-semibold">
                  Chat now
                </span>
              </span>
            </a>
          </div>

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener"
            className="group mx-5 mt-2.5 mb-5 flex items-start gap-3 rounded-lg bg-muted p-3.5"
          >
            <MapPinIcon
              className="mt-0.5 size-4.5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="flex-1 text-sm leading-snug">
              <span className="block font-semibold">{ADDRESS.street}</span>
              <span className="block text-muted-foreground">
                {ADDRESS.locality}
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-primary">
                Get directions
                <ArrowUpRightIcon
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </span>
          </a>
        </div>

        <div className="shrink-0 border-t bg-background p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Button asChild size="pill" className="w-full">
            <EnquiryLink type="Test Ride" onClick={close}>
              Book a Test Ride
            </EnquiryLink>
          </Button>
          <a
            href={PHONES.landline.href}
            className="mt-2.5 block text-center text-xs text-muted-foreground hover:text-foreground"
          >
            Showroom landline ·{" "}
            <span className="font-semibold">{PHONES.landline.display}</span>
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
