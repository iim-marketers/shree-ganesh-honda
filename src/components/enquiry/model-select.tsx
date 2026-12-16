import { fieldControlClass } from "@/components/enquiry/form-field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { OTHER_MODEL } from "@/lib/enquiry"
import { getModelsByCategory, type ModelCategory } from "@/lib/models"
import { cn } from "@/lib/utils"

type ModelSelectProps = Omit<React.ComponentProps<typeof SelectTrigger>, "children"> & {
  category: ModelCategory | ""
  value: string
  onValueChange: (modelId: string) => void
}

export function ModelSelect({
  category,
  value,
  onValueChange,
  className,
  ...triggerProps
}: ModelSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange} disabled={!category}>
      <SelectTrigger className={cn(fieldControlClass, "h-11 w-full", className)} {...triggerProps}>
        <SelectValue placeholder={category ? "Select a model" : "Select a type first"} />
      </SelectTrigger>
      <SelectContent position="popper">
        {category &&
          getModelsByCategory(category).map((model) => (
            <SelectItem key={model.id} value={model.id}>
              Honda {model.name}
            </SelectItem>
          ))}
        <SelectSeparator />
        <SelectItem value={OTHER_MODEL}>Not sure yet / Other</SelectItem>
      </SelectContent>
    </Select>
  )
}
