import Image from "next/image"

import hondaLogo from "@/assets/honda-logo.png"
import { SiteLink } from "@/components/shared/site-link"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

type BrandProps = Omit<React.ComponentProps<typeof SiteLink>, "href"> & {
  preload?: boolean
}

export function Brand({ className, preload = false, ...props }: BrandProps) {
  return (
    <SiteLink
      href="/"
      aria-label={`${SITE.name} home`}
      className={cn(
        "flex shrink-0 items-end gap-2 min-[360px]:gap-2.5 sm:gap-3.5 xl:items-center",
        className,
      )}
      {...props}
    >
      <Image
        src={hondaLogo}
        alt="Honda"
        preload={preload}
        className="h-4 w-auto min-[360px]:h-4.5 sm:h-7.5"
      />
      <span aria-hidden="true" className="w-px self-stretch bg-border" />
      <span className="-mb-[0.1em] font-heading text-[13.5px] leading-none min-[360px]:text-[15px] sm:text-xl xl:mb-0 xl:leading-[1.1]">
        <b className="block font-bold tracking-[0.03em] whitespace-nowrap uppercase">
          {SITE.name}
        </b>
        <small className="hidden font-sans text-xs text-muted-foreground xl:block">
          {SITE.tagline}
        </small>
      </span>
    </SiteLink>
  )
}
