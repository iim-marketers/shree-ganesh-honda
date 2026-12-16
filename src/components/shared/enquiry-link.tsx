"use client"

import { useShowroom } from "@/components/providers/showroom-provider"
import { SectionLink } from "@/components/shared/section-link"
import type { EnquiryType } from "@/lib/enquiry"

type EnquiryLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  type: EnquiryType
  modelId?: string
}

export function EnquiryLink({ type, modelId, onClick, ...props }: EnquiryLinkProps) {
  const { prefillEnquiry } = useShowroom()

  return (
    <SectionLink
      href="#enquire"
      onClick={(event) => {
        prefillEnquiry(modelId ? { type, modelId } : { type })
        onClick?.(event)
      }}
      {...props}
    />
  )
}
