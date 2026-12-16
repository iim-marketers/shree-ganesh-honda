import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export const fieldControlClass =
  "rounded-sm border-[1.5px] px-3 text-[15px] md:text-[15px] focus-visible:border-foreground focus-visible:ring-0"

export const fieldErrorId = (id: string) => `${id}-error`

type FormFieldProps = {
  id: string
  label: string
  error?: string
  className?: string
  children: React.ReactNode
}

export function FormField({ id, label, error, className, children }: FormFieldProps) {
  return (
    <div className={cn("mb-3.5 grid content-start gap-1.5", className)}>
      <Label htmlFor={id} className="text-[13px] font-semibold text-foreground/80">
        {label}
      </Label>
      {children}
      {error && (
        <p id={fieldErrorId(id)} role="alert" className="text-[13px] text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
