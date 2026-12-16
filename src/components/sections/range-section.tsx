"use client"

import { ModelGrid } from "@/components/models/model-grid"
import { useShowroom, type RangeFilter } from "@/components/providers/showroom-provider"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getModelsByCategory, MODELS, type HondaModel } from "@/lib/models"

const RANGE_TABS: { value: RangeFilter; label: string; models: HondaModel[] }[] = [
  { value: "all", label: "All", models: MODELS },
  { value: "motorcycle", label: "Motorcycles", models: getModelsByCategory("motorcycle") },
  { value: "scooter", label: "Scooters", models: getModelsByCategory("scooter") },
]

export function RangeSection() {
  const { filter, setFilter } = useShowroom()

  return (
    <section id="range" className="scroll-mt-20 bg-muted py-13 sm:py-18">
      <Container>
        <Tabs value={filter} onValueChange={(value) => setFilter(value as RangeFilter)}>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our Range"
              title="Find your Honda"
              description="Every motorcycle and scooter below is available at our Domjur showroom. Tap a colour to see it, or open a model for full details."
            />
            <TabsList className="h-auto rounded-full border bg-background p-1">
              {RANGE_TABS.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="rounded-full px-3.5 py-2 text-[13px] font-semibold tracking-[0.03em] text-foreground/80 uppercase data-active:bg-foreground data-active:text-background sm:px-5.5 sm:py-2.5 sm:text-[15px]"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Reveal>

          {RANGE_TABS.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <ModelGrid models={tab.models} />
            </TabsContent>
          ))}
        </Tabs>
      </Container>
    </section>
  )
}
