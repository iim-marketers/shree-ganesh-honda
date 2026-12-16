"use client"

import { useShowroom } from "@/components/providers/showroom-provider"
import { SiteLink } from "@/components/shared/site-link"
import type { EnquiryType } from "@/lib/enquiry"

type EnquiryLinkProps = Omit<React.ComponentProps<typeof SiteLink>, "href"> & {
  type: EnquiryType
  modelId?: string
}

export function EnquiryLink({ type, modelId, onClick, ...props }: EnquiryLinkProps) {
  const { prefillEnquiry } = useShowroom()

  return (
    <SiteLink
      href="#enquire"
      onClick={(event) => {
        prefillEnquiry(modelId ? { type, modelId } : { type })
        onClick?.(event)
      }}
      {...props}
    />
  )
}
