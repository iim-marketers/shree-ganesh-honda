"use client"

import { createContext, use, useCallback, useMemo, useState } from "react"

import type { EnquiryType } from "@/lib/enquiry"
type ModelDialogState = {
  modelId: string | null
  colourIndex: number
  open: boolean
}

type EnquiryPrefill = {
  modelId: string
  type: EnquiryType
}

type ShowroomContextValue = {
  modelDialog: ModelDialogState
  openModel: (modelId: string, colourIndex?: number) => void
  closeModel: () => void
  enquiry: EnquiryPrefill
  prefillEnquiry: (prefill: Partial<EnquiryPrefill>) => void
}

const ShowroomContext = createContext<ShowroomContextValue | null>(null)

export function ShowroomProvider({ children }: { children: React.ReactNode }) {
  const [modelDialog, setModelDialog] = useState<ModelDialogState>({
    modelId: null,
    colourIndex: 0,
    open: false,
  })
  const [enquiry, setEnquiry] = useState<EnquiryPrefill>({ modelId: "", type: "Test Ride" })

  const openModel = useCallback((modelId: string, colourIndex = 0) => {
    setModelDialog({ modelId, colourIndex, open: true })
  }, [])

  // Keep modelId so the dialog still has content during its exit animation.
  const closeModel = useCallback(() => {
    setModelDialog((current) => ({ ...current, open: false }))
  }, [])

  const prefillEnquiry = useCallback((prefill: Partial<EnquiryPrefill>) => {
    setEnquiry((current) => ({ ...current, ...prefill }))
  }, [])

  const value = useMemo(
    () => ({ modelDialog, openModel, closeModel, enquiry, prefillEnquiry }),
    [modelDialog, openModel, closeModel, enquiry, prefillEnquiry],
  )

  return <ShowroomContext value={value}>{children}</ShowroomContext>
}

export function useShowroom() {
  const context = use(ShowroomContext)
  if (!context) {
    throw new Error("useShowroom must be used within <ShowroomProvider>")
  }
  return context
}
