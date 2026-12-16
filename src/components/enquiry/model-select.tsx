import { fieldControlClass } from "@/components/enquiry/form-field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { OTHER_MODEL } from "@/lib/enquiry"
import { getModelsByCategory, type ModelCategory } from "@/lib/models"
import { cn } from "@/lib/utils"

const GROUPS: { label: string; category: ModelCategory }[] = [
  { label: "Motorcycles", category: "motorcycle" },
  { label: "Scooters", category: "scooter" },
]

type ModelSelectProps = Omit<React.ComponentProps<typeof SelectTrigger>, "children"> & {
  value: string
  onValueChange: (modelId: string) => void
}

export function ModelSelect({ value, onValueChange, className, ...triggerProps }: ModelSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={cn(fieldControlClass, "h-11 w-full", className)} {...triggerProps}>
        <SelectValue placeholder="Select a model" />
      </SelectTrigger>
      <SelectContent position="popper">
        {GROUPS.map((group) => (
          <SelectGroup key={group.category}>
            <SelectLabel>{group.label}</SelectLabel>
            {getModelsByCategory(group.category).map((model) => (
              <SelectItem key={model.id} value={model.id}>
                Honda {model.name}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
        <SelectSeparator />
        <SelectItem value={OTHER_MODEL}>Not sure yet / Other</SelectItem>
      </SelectContent>
    </Select>
  )
}
