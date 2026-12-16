"use client"

import { useState } from "react"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { ModelLink } from "@/components/shared/model-link"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { HERO_BANNERS } from "@/lib/banners"
import { cn } from "@/lib/utils"

const AUTOPLAY_DELAY_MS = 6000

// 113px = top bar + header, including its border.
const SLIDE_HEIGHT = "h-[min(50vw,calc(100svh-113px))]"

const arrowClass =
  "absolute top-1/2 hidden size-11.5 -translate-y-1/2 rounded-full bg-white/85 text-foreground shadow-[0_2px_10px_rgba(0,0,0,0.2)] hover:bg-white sm:inline-flex"

export function HeroCarousel() {
  const [autoplay] = useState(() =>
    Autoplay({ delay: AUTOPLAY_DELAY_MS, stopOnInteraction: false }),
  )
  const [api, setApi] = useState<CarouselApi>()

  const navigate = (move: (api: NonNullable<CarouselApi>) => void) => {
    if (!api) return
    move(api)
    autoplay.reset()
  }

  return (
    <section aria-label="Featured models" className="relative bg-black">
      <Carousel setApi={setApi} opts={{ loop: true }} plugins={[autoplay]}>
        <CarouselContent className="ml-0">
          {HERO_BANNERS.map((banner, index) => (
            <CarouselItem key={banner.modelId} className="pl-0">
              <ModelLink
                modelId={banner.modelId}
                className={cn("flex w-full justify-center", SLIDE_HEIGHT)}
              >
                <Image
                  src={banner.image}
                  alt={banner.alt}
                  preload={index === 0}
                  sizes="100vw"
                  className="h-full w-full object-contain"
                />
              </ModelLink>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <Button
        size="icon"
        aria-label="Previous slide"
        className={cn(arrowClass, "left-4.5")}
        onClick={() => navigate((carousel) => carousel.scrollPrev())}
      >
        <ChevronLeftIcon className="size-5" strokeWidth={2.5} />
      </Button>
      <Button
        size="icon"
        aria-label="Next slide"
        className={cn(arrowClass, "right-4.5")}
        onClick={() => navigate((carousel) => carousel.scrollNext())}
      >
        <ChevronRightIcon className="size-5" strokeWidth={2.5} />
      </Button>
    </section>
  )
}
