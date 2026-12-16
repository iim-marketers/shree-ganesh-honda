import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { ModelGrid } from "@/components/models/model-grid"
import { ModelPhoto } from "@/components/models/model-photo"
import { Container } from "@/components/shared/container"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { buttonVariants } from "@/components/ui/button"
import {
  CATEGORY_PAGES,
  getFeaturedModels,
  getModel,
  getModelsByCategory,
  type CategoryPage,
} from "@/lib/models"
import { cn } from "@/lib/utils"

function displacementRange(category: CategoryPage["category"]) {
  const cc = getModelsByCategory(category).map((model) =>
    Math.round(parseFloat(model.spec.displacement)),
  )
  return `${Math.min(...cc)}–${Math.max(...cc)} cc`
}

function CategoryTile({ page }: { page: CategoryPage }) {
  const models = getModelsByCategory(page.category)
  const cover = getModel(page.coverModelId) ?? models[0]

  return (
    <Link
      href={page.href}
      className="group flex w-full flex-col overflow-hidden rounded-lg border border-transparent bg-card transition duration-250 hover:-translate-y-1 hover:border-border hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-showroom">
        <span className="absolute top-3.5 left-3.5 z-10 rounded-sm bg-foreground px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-background uppercase">
          {models.length} models
        </span>
        <div className="absolute inset-[6%] transition-transform duration-400 group-hover:scale-[1.04]">
          <ModelPhoto
            model={cover}
            colour={cover.colours[0]}
            sizes="(max-width: 768px) 92vw, 600px"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pt-4.5 pb-5 sm:px-6 sm:pb-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-heading text-[32px] leading-[1.1] font-bold uppercase sm:text-[38px]">
            {page.title}
          </h3>
          <span className="shrink-0 text-sm font-semibold text-muted-foreground">
            {displacementRange(page.category)}
          </span>
        </div>
        <p className="mt-1 mb-5 text-[15px] text-muted-foreground">
          {models.map((model) => model.name).join(" · ")}
        </p>
        <span
          className={cn(
            buttonVariants({ size: "pill" }),
            "mt-auto self-start group-hover:bg-primary-hover",
          )}
        >
          View all {page.title.toLowerCase()}
          <ArrowRightIcon
            className="size-4.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  )
}

export function RangeSection() {
  return (
    <section id="range" className="scroll-mt-20 bg-muted py-13 sm:py-18">
      <Container>
        <Reveal className="mb-8">
          <SectionHeading
            eyebrow="Our Range"
            title="Find your Honda"
            description="Some of our most popular models. Tap a colour to see it, or open a model for full details."
          />
        </Reveal>

        <ModelGrid models={getFeaturedModels()} />

        <Reveal className="mt-14 mb-6 sm:mt-18">
          <h3 className="font-heading text-[28px] leading-[1.1] font-bold uppercase sm:text-[32px]">
            Browse the full range
          </h3>
          <p className="mt-1 text-muted-foreground">
            See every model at our Domjur showroom, with its colours and key specs.
          </p>
        </Reveal>

        <div className="grid gap-5.5 md:grid-cols-2">
          {Object.values(CATEGORY_PAGES).map((page) => (
            <Reveal key={page.category} className="flex">
              <CategoryTile page={page} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
