"use client"

import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete"
import { inputStyles } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { useComboboxFocus } from "./combobox-focus"

export const Autocomplete = BaseAutocomplete.Root
export const AutocompleteList = BaseAutocomplete.List
export const AutocompleteEmpty = BaseAutocomplete.Empty

type Styled<T> = Omit<T, "className"> & { className?: string }

export function AutocompleteInput({ className, ...props }: Styled<BaseAutocomplete.Input.Props>) {
  return <BaseAutocomplete.Input className={cn(inputStyles, className)} {...props} />
}

export function AutocompleteContent({ className, suggestionsLabel = "Suggestions", ...props }: Styled<BaseAutocomplete.Popup.Props> & { suggestionsLabel?: string }) {
  const positionerRef = useComboboxFocus()
  return (
    <BaseAutocomplete.Portal role="region" aria-label={suggestionsLabel}>
      <BaseAutocomplete.Positioner ref={positionerRef} sideOffset={6} collisionPadding={8} className="z-50">
        <BaseAutocomplete.Popup className={cn(
          "max-h-[min(20rem,var(--available-height))] w-(--anchor-width) overflow-y-auto wrap-anywhere rounded-lg border border-border bg-popover p-1 text-sm text-popover-foreground shadow-lg",
          className
        )} {...props} />
      </BaseAutocomplete.Positioner>
    </BaseAutocomplete.Portal>
  )
}

export function AutocompleteItem({ className, ...props }: Styled<BaseAutocomplete.Item.Props>) {
  return <BaseAutocomplete.Item className={cn("rounded-md px-2 py-1.5 data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-50", className)} {...props} />
}
