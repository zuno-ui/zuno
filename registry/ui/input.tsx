"use client"

import { Input as BaseInput } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

export const inputStyles = [
  "min-h-11 w-full rounded-lg border border-input bg-[light-dark(transparent,var(--muted))] px-3 py-2 text-base text-foreground shadow-xs placeholder:text-muted-foreground",
  "transition-colors duration-(--zuno-duration-fast) motion-reduce:transition-none",
  "focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring/50",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "[&:is([aria-invalid=true],[data-invalid])]:border-destructive [&:is([aria-invalid=true],[data-invalid])]:outline-destructive",
]

export function Input({ className, ...props }: BaseInput.Props) {
  return <BaseInput
    className={state => cn(
      inputStyles,
      typeof className === "function" ? className(state) : className
    )}
    {...props}
  />
}
