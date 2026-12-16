import Link from "next/link";

import { ModelGrid } from "@/components/models/model-grid";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { EnquirySection } from "@/components/sections/enquiry-section";
import {
  CATEGORY_PAGES,
  getModelsByCategory,
  type ModelCategory,
} from "@/lib/models";
import { cn } from "@/lib/utils";

function CategorySwitch({ current }: { current: ModelCategory }) {
  return (
    <nav
      aria-label="Range"
      className="flex h-auto rounded-full border bg-background p-1"
    >
      {Object.values(CATEGORY_PAGES).map((page) => {
        const active = page.category === current;
        return (
          <Link
            key={page.category}
            href={page.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-full px-3.5 py-2 text-[13px] font-semibold tracking-[0.03em] text-foreground/80 uppercase transition-colors hover:text-foreground sm:px-5.5 sm:py-2.5 sm:text-[15px]",
              active && "bg-foreground text-background hover:text-background",
            )}
          >
            {page.title}
          </Link>
        );
      })}
    </nav>
  );
}

export function CategoryRange({ category }: { category: ModelCategory }) {
  const page = CATEGORY_PAGES[category];
  const models = getModelsByCategory(category);

  return (
    <>
      <section className="bg-muted pt-7 pb-13 sm:pt-9 sm:pb-18">
        <Container>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              as="h1"
              eyebrow={`${models.length} models`}
              title={`Honda ${page.title}`}
              description={`${page.description} Tap a colour to see it, or open a model for full details.`}
            />
            <CategorySwitch current={category} />
          </Reveal>

          <ModelGrid models={models} />
        </Container>
      </section>
      <EnquirySection />
    </>
  );
}
