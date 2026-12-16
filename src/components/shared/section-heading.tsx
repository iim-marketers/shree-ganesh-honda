import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  inverted?: boolean
  as?: "h1" | "h2"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverted = false,
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="text-sm font-bold tracking-[0.12em] text-primary uppercase">{eyebrow}</p>
      <Heading className="mt-1.5 mb-3 font-heading text-[clamp(32px,4vw,48px)] leading-[1.05] font-bold uppercase">
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "max-w-[640px]",
            inverted ? "text-neutral-400" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
