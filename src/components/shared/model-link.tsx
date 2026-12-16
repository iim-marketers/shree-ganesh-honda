"use client"

import { useShowroom } from "@/components/providers/showroom-provider"

type ModelLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
  modelId: string
}

export function ModelLink({ modelId, onClick, ...props }: ModelLinkProps) {
  const { openModel } = useShowroom()

  return (
    <a
      href="#range"
      onClick={(event) => {
        event.preventDefault()
        openModel(modelId)
        onClick?.(event)
      }}
      {...props}
    />
  )
}
