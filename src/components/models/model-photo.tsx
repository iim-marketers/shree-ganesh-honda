import Image from "next/image"

import { getModelImageAlt, type HondaModel, type ModelColour } from "@/lib/models"
import { cn } from "@/lib/utils"

type ModelPhotoProps = {
  model: HondaModel
  colour: ModelColour
  sizes: string
  className?: string
}

export function ModelPhoto({ model, colour, sizes, className }: ModelPhotoProps) {
  return (
    <Image
      key={colour.image}
      src={colour.image}
      alt={getModelImageAlt(model, colour)}
      fill
      sizes={sizes}
      className={cn("object-contain duration-300 animate-in fade-in-0", className)}
    />
  )
}
