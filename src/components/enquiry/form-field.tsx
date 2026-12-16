import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export const fieldControlClass =
  "rounded-sm border-[1.5px] px-3 text-[15px] md:text-[15px] focus-visible:border-foreground focus-visible:ring-0"

type FormFieldProps = {
  id: string
  label: string
  className?: string
  children: React.ReactNode
}

export function FormField({ id, label, className, children }: FormFieldProps) {
  return (
    <div className={cn("mb-3.5 grid gap-1.5", className)}>
      <Label htmlFor={id} className="text-[13px] font-semibold text-foreground/80">
        {label}
      </Label>
      {children}
    </div>
  )
}
