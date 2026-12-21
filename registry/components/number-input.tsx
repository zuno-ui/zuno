"use client"

import { NumberField } from "@base-ui/react/number-field"
import { cn } from "@/lib/utils"

type NumberInputProps = Omit<NumberField.Root.Props, "children" | "className"> & {
  className?: string
  inputProps?: NumberField.Input.Props
  incrementLabel?: string
  decrementLabel?: string
}

const stepButton = "grid size-11 shrink-0 place-items-center rounded-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring data-disabled:opacity-50"

export function NumberInput({
  inputProps, className, incrementLabel = "Increase", decrementLabel = "Decrease",
  "aria-invalid": invalid, "aria-label": label, "aria-labelledby": labelledBy, "aria-describedby": description, ...props
}: NumberInputProps) {
  return (
    <NumberField.Root {...props} className={cn("min-w-0 w-full", className)}>
      <NumberField.Group className="flex items-center rounded-lg border border-input bg-[light-dark(transparent,var(--muted))] text-foreground focus-within:border-ring has-aria-invalid:border-destructive">
        <NumberField.Decrement className={stepButton} aria-label={decrementLabel}>
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true"><path d="M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </NumberField.Decrement>
        <NumberField.Input
          aria-invalid={invalid}
          aria-label={label}
          aria-labelledby={labelledBy}
          aria-describedby={description}
          className="min-h-11 min-w-0 flex-1 bg-transparent text-center text-base tabular-nums focus-visible:outline-2 focus-visible:outline-ring/50 disabled:opacity-50"
          {...inputProps}
        />
        <NumberField.Increment className={stepButton} aria-label={incrementLabel}>
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true"><path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  )
}
