"use client"

import { ListboxPreview as BaseListbox } from "@base-ui/react/listbox"
import { cn } from "@/lib/utils"

export const Listbox = BaseListbox.Root
export const ListboxLabel = BaseListbox.Label
export const ListboxGroup = BaseListbox.Group
export const ListboxGroupLabel = BaseListbox.GroupLabel

export function ListboxList({ className, ...props }: Omit<BaseListbox.List.Props, "className"> & { className?: string }) {
  return <BaseListbox.List className={cn("max-h-72 overflow-auto rounded-lg border border-input bg-background p-1 text-foreground focus-visible:outline-2 focus-visible:outline-ring data-[orientation=horizontal]:flex", className)} {...props} />
}

export function ListboxItem({ className, children, ...props }: Omit<BaseListbox.Item.Props, "className"> & { className?: string }) {
  return (
    <BaseListbox.Item className={cn(
      "flex min-h-10 wrap-anywhere items-center justify-between gap-3 rounded-md px-3 text-sm data-selected:bg-muted data-selected:font-medium data-highlighted:bg-accent data-highlighted:text-accent-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-disabled:opacity-50",
      className
    )} {...props}>
      {children}
      <BaseListbox.ItemIndicator aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden="true"><path d="M13.5 4.5 6.5 11.5 3 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </BaseListbox.ItemIndicator>
    </BaseListbox.Item>
  )
}
