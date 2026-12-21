"use client"

import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar"
import { cn } from "@/lib/utils"

export const ToolbarGroup = BaseToolbar.Group
export const ToolbarLink = BaseToolbar.Link
export const ToolbarInput = BaseToolbar.Input

export function Toolbar({ className, ...props }: Omit<BaseToolbar.Root.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Root className={cn("inline-flex max-w-full flex-wrap wrap-anywhere items-center gap-1 rounded-lg border border-border bg-background p-1 text-foreground data-[orientation=vertical]:flex-col", className)} {...props} />
}

export function ToolbarButton({ className, ...props }: Omit<BaseToolbar.Button.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Button className={cn("min-h-9 rounded-md px-3 text-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring data-disabled:opacity-50", className)} {...props} />
}

export function ToolbarSeparator({ className, ...props }: Omit<BaseToolbar.Separator.Props, "className"> & { className?: string }) {
  return <BaseToolbar.Separator className={cn("bg-border data-[orientation=vertical]:h-5 data-[orientation=vertical]:w-px data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full", className)} {...props} />
}
