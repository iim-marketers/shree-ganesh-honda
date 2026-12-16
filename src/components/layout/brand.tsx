import Image from "next/image"

import hondaLogo from "@/assets/honda-logo.png"
import { SectionLink } from "@/components/shared/section-link"
import { SITE } from "@/lib/site"

export function Brand() {
  return (
    <SectionLink
      href="#top"
      aria-label={`${SITE.name} home`}
      className="flex items-center gap-2.5 sm:gap-3.5"
    >
      <Image src={hondaLogo} alt="Honda" preload className="h-5.5 w-auto sm:h-7.5" />
      <span className="border-l pl-2.5 leading-[1.1] sm:pl-3.5">
        <b className="block font-heading text-[15px] font-bold tracking-[0.03em] whitespace-nowrap uppercase sm:text-xl">
          {SITE.name}
        </b>
        <small className="hidden text-xs text-muted-foreground xl:block">{SITE.tagline}</small>
      </span>
    </SectionLink>
  )
}
