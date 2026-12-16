import type { ModelColour } from "@/lib/models"
import { cn } from "@/lib/utils"

type ColourSwatchesProps = {
  colours: ModelColour[]
  selectedIndex: number
  onSelect: (index: number) => void
  size?: "sm" | "md"
  className?: string
}

export function ColourSwatches({
  colours,
  selectedIndex,
  onSelect,
  size = "sm",
  className,
}: ColourSwatchesProps) {
  return (
    <div role="group" aria-label="Colours" className={cn("flex flex-wrap items-center gap-2", className)}>
      {colours.map((colour, index) => (
        <button
          key={colour.name}
          type="button"
          title={colour.name}
          aria-label={colour.name}
          aria-pressed={index === selectedIndex}
          onClick={() => onSelect(index)}
          style={{ backgroundColor: colour.hex }}
          className={cn(
            "rounded-full border-2 border-white ring-1 ring-neutral-300 transition-shadow",
            "aria-pressed:ring-2 aria-pressed:ring-foreground focus-visible:outline-2 focus-visible:outline-offset-2",
            size === "sm" ? "size-5" : "size-6.5",
          )}
        />
      ))}
    </div>
  )
}
