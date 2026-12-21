"use client"

import { Field as BaseField } from "@base-ui/react/field"
import { cn } from "@/lib/utils"

export function Field({ className, ...props }: BaseField.Root.Props) {
  return <BaseField.Root className={cn("flex flex-col gap-2", className)} {...props} />
}
export function FieldLabel({ className, ...props }: BaseField.Label.Props) {
  return <BaseField.Label className={cn("text-sm font-medium", className)} {...props} />
}
export function FieldControl({ className, ...props }: BaseField.Control.Props) {
  return <BaseField.Control
    className={cn(
      "min-h-11 w-full rounded-lg border border-input bg-[light-dark(transparent,var(--muted))] px-3 py-2 text-base text-foreground shadow-xs placeholder:text-muted-foreground",
      "transition-colors duration-(--zuno-duration-fast) motion-reduce:transition-none",
      "focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring/50",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "[&:is([aria-invalid=true],[data-invalid])]:border-destructive [&:is([aria-invalid=true],[data-invalid])]:outline-destructive",
      className
    )}
    {...props}
  />
}
export function FieldDescription({ className, ...props }: BaseField.Description.Props) {
  return <BaseField.Description className={cn("text-sm text-muted-foreground", className)} {...props} />
}
export function FieldError({ className, ...props }: BaseField.Error.Props) {
  return <BaseField.Error className={cn("text-sm text-destructive", className)} {...props} />
}
export const FieldValidity = BaseField.Validity
