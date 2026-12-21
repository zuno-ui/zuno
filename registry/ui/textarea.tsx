"use client"

import type { ComponentProps } from "react"
import { Field as BaseField } from "@base-ui/react/field"
import { cn } from "@/lib/utils"

type TextareaProps = ComponentProps<"textarea"> & {
  onValueChange?: BaseField.Control.Props["onValueChange"]
}

export function Textarea({ className, value, defaultValue, disabled, name, id, onValueChange, rows = 4, ...props }: TextareaProps) {
  return <BaseField.Control
    value={value}
    defaultValue={defaultValue}
    disabled={disabled}
    name={name}
    id={id}
    onValueChange={onValueChange}
    className={cn(
      "min-h-24 w-full resize-y rounded-lg border border-input bg-[light-dark(transparent,var(--muted))] px-3 py-2 text-base text-foreground shadow-xs placeholder:text-muted-foreground",
      "transition-colors duration-(--zuno-duration-fast) motion-reduce:transition-none",
      "focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring/50",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "[&:is([aria-invalid=true],[data-invalid])]:border-destructive [&:is([aria-invalid=true],[data-invalid])]:outline-destructive",
      className
    )}
    render={<textarea rows={rows} {...props} />}
  />
}
