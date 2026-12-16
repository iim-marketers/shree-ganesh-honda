"use client"

import { useShowroom } from "@/components/providers/showroom-provider"
import { CATEGORY_PAGES, getModel } from "@/lib/models"

type ModelLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  modelId: string
}

export function ModelLink({ modelId, onClick, ...props }: ModelLinkProps) {
  const { openModel } = useShowroom()
  const model = getModel(modelId)

  return (
    <a
      href={model ? CATEGORY_PAGES[model.category].href : "/"}
      onClick={(event) => {
        event.preventDefault()
        openModel(modelId)
        onClick?.(event)
      }}
      {...props}
    />
  )
}
