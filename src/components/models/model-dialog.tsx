"use client"

import { useRef, useState } from "react"

import { ColourSwatches } from "@/components/models/colour-swatches"
import { ModelPhoto } from "@/components/models/model-photo"
import { SpecTable } from "@/components/models/spec-table"
import { useShowroom } from "@/components/providers/showroom-provider"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import type { EnquiryType } from "@/lib/enquiry"
import { CATEGORY_LABELS, getModel, type HondaModel } from "@/lib/models"
import { SITE } from "@/lib/site"

type ModelDetailsProps = {
  model: HondaModel
  initialColourIndex: number
  onEnquire: (type: EnquiryType) => void
}

function ModelDetails({ model, initialColourIndex, onEnquire }: ModelDetailsProps) {
  const [colourIndex, setColourIndex] = useState(initialColourIndex)
  const colour = model.colours[colourIndex]

  return (
    <>
      <div className="flex flex-col items-center justify-center bg-showroom px-6 pt-14 pb-6 lg:pt-10">
        <div className="relative aspect-4/3 max-h-105 w-full">
          <ModelPhoto model={model} colour={colour} sizes="(max-width: 1024px) 92vw, 560px" />
        </div>
        <ColourSwatches
          colours={model.colours}
          selectedIndex={colourIndex}
          onSelect={setColourIndex}
          size="md"
          className="mt-4.5 justify-center"
        />
        <p className="mt-3 font-semibold text-foreground/80">{colour.name}</p>
      </div>

      <div className="p-6 sm:px-8 sm:pt-10 sm:pb-8">
        <p className="text-sm font-bold tracking-[0.12em] text-primary uppercase">
          {CATEGORY_LABELS[model.category]}
        </p>
        <DialogTitle className="font-heading text-[40px] leading-none font-bold uppercase">
          Honda {model.name}
        </DialogTitle>
        <DialogDescription className="mt-1.5 text-base">{model.tagline}</DialogDescription>

        <SpecTable spec={model.spec} />

        <div className="flex flex-wrap gap-2.5">
          <Button size="pill" className="flex-1" onClick={() => onEnquire("Test Ride")}>
            Book Test Ride
          </Button>
          <Button variant="ink" size="pill" className="flex-1" onClick={() => onEnquire("Price Quote")}>
            Get Price
          </Button>
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          <a href={SITE.hondaUrl + model.path} target="_blank" rel="noopener" className="underline">
            See full features on honda2wheelersindia.com ↗
          </a>
        </p>
      </div>
    </>
  )
}

export function ModelDialog() {
  const { modelDialog, closeModel, prefillEnquiry } = useShowroom()
  const model = modelDialog.modelId ? getModel(modelDialog.modelId) : undefined
  const scrollToEnquiryOnClose = useRef(false)

  const handleEnquire = (type: EnquiryType) => {
    if (!model) return
    prefillEnquiry({ modelId: model.id, type })
    scrollToEnquiryOnClose.current = true
    closeModel()
  }

  // Radix's focus return would scroll back to the trigger; go to the form instead.
  const handleCloseAutoFocus = (event: Event) => {
    if (!scrollToEnquiryOnClose.current) return
    scrollToEnquiryOnClose.current = false
    event.preventDefault()
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <Dialog open={modelDialog.open} onOpenChange={(open) => !open && closeModel()}>
      {model && (
        <DialogContent
          onCloseAutoFocus={handleCloseAutoFocus}
          className="max-h-[92vh] gap-0 overflow-y-auto rounded-lg p-0 sm:max-w-[1040px] lg:grid-cols-[1.15fr_1fr]"
        >
          <ModelDetails
            key={model.id}
            model={model}
            initialColourIndex={modelDialog.colourIndex}
            onEnquire={handleEnquire}
          />
        </DialogContent>
      )}
    </Dialog>
  )
}
