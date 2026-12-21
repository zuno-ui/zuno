"use client"

import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu"
import { cn } from "@/lib/utils"
import { usePortalFocus } from "./portal-focus"

export const ContextMenu = BaseContextMenu.Root
export const ContextMenuTrigger = BaseContextMenu.Trigger
export const ContextMenuGroup = BaseContextMenu.Group
export { DropdownMenuItem as ContextMenuItem, DropdownMenuSeparator as ContextMenuSeparator } from "@/components/ui/dropdown-menu"

export function ContextMenuContent({ className, regionLabel = "Context actions", ...props }: Omit<BaseContextMenu.Popup.Props, "className"> & { regionLabel?: string; className?: string }) {
  const portalRef = usePortalFocus(true)
  return (
    <BaseContextMenu.Portal ref={portalRef} role="region" aria-label={regionLabel}>
      <BaseContextMenu.Positioner collisionPadding={8} className="z-50">
        <BaseContextMenu.Popup className={cn("max-h-(--available-height) min-w-40 max-w-(--available-width) overflow-auto wrap-anywhere rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg outline-none", className)} {...props} />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  )
}
