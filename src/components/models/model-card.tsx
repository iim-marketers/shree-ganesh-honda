"use client"

import { useState } from "react"

import { ColourSwatches } from "@/components/models/colour-swatches"
import { ModelPhoto } from "@/components/models/model-photo"
import { useShowroom } from "@/components/providers/showroom-provider"
import { EnquiryLink } from "@/components/shared/enquiry-link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getSpecHighlights, type HondaModel } from "@/lib/models"

export function ModelCard({ model }: { model: HondaModel }) {
  const { openModel } = useShowroom()
  const [colourIndex, setColourIndex] = useState(0)
  const colour = model.colours[colourIndex]
  const openDetails = () => openModel(model.id, colourIndex)

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-transparent bg-card transition duration-250 hover:-translate-y-1 hover:border-border hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
      <button
        type="button"
        onClick={openDetails}
        aria-label={`View details of Honda ${model.name}`}
        className="relative aspect-4/3 overflow-hidden bg-showroom"
      >
        {model.tag && (
          <Badge className="absolute top-3.5 left-3.5 z-10 rounded-sm px-2.5 text-[11px] font-bold tracking-[0.08em] uppercase">
            {model.tag}
          </Badge>
        )}
        <div className="absolute inset-[4%] transition-transform duration-400 group-hover:scale-[1.04]">
          <ModelPhoto
            model={model}
            colour={colour}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 300px"
          />
        </div>
      </button>

      <div className="flex flex-1 flex-col px-5 pt-4.5 pb-5">
        <h3 className="font-heading text-[26px] leading-[1.1] font-bold uppercase">{model.name}</h3>
        <p className="mt-0.5 mb-3 text-sm text-muted-foreground">{model.tagline}</p>

        <ColourSwatches
          colours={model.colours}
          selectedIndex={colourIndex}
          onSelect={setColourIndex}
          className="mb-2"
        />
        <p className="min-h-5 text-[13px] text-muted-foreground">{colour.name}</p>

        <dl className="mt-3.5 mb-4 grid grid-cols-3 divide-x border-y">
          {getSpecHighlights(model.spec).map((item) => (
            <div key={item.label} className="flex flex-col-reverse px-1 py-2.5 text-center">
              <dt className="text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
                {item.label}
              </dt>
              <dd className="font-heading text-[19px] leading-[1.1] font-bold">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex gap-2.5">
          <Button variant="ink" size="pill-sm" className="flex-1" onClick={openDetails}>
            Explore
          </Button>
          <Button asChild size="pill-sm" className="flex-1">
            <EnquiryLink type="Price Quote" modelId={model.id}>
              Enquire
            </EnquiryLink>
          </Button>
        </div>
      </div>
    </article>
  )
}
