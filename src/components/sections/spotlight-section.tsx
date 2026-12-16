import Image from "next/image"

import { ModelLink } from "@/components/shared/model-link"
import { SPOTLIGHT_BANNERS } from "@/lib/banners"

export function SpotlightSection() {
  return (
    <section aria-label="Spotlight" className="grid sm:grid-cols-2">
      {SPOTLIGHT_BANNERS.map((banner) => (
        <ModelLink key={banner.modelId} modelId={banner.modelId} className="group block overflow-hidden">
          <Image
            src={banner.image}
            alt={banner.alt}
            sizes="(max-width: 640px) 100vw, 50vw"
            className="w-full transition-transform duration-600 group-hover:scale-[1.03]"
          />
        </ModelLink>
      ))}
    </section>
  )
}
