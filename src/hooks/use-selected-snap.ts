"use client"

import { useCallback, useSyncExternalStore } from "react"

import type { CarouselApi } from "@/components/ui/carousel"

export function useSelectedSnap(api: CarouselApi) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) return () => {}
      api.on("select", onChange)
      return () => {
        api.off("select", onChange)
      }
    },
    [api],
  )

  return useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() ?? 0,
    () => 0,
  )
}
