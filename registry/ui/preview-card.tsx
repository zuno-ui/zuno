"use client"

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card"
import { cn } from "@/lib/utils"

export const PreviewCard = BasePreviewCard.Root
export const PreviewCardTrigger = BasePreviewCard.Trigger

export function PreviewCardContent({ className, regionLabel = "Preview", ...props }: Omit<BasePreviewCard.Popup.Props, "className"> & { regionLabel?: string; className?: string }) {
  return (
    <BasePreviewCard.Portal role="region" aria-label={regionLabel}>
      <BasePreviewCard.Positioner sideOffset={8} collisionPadding={8} className="z-50">
        <BasePreviewCard.Popup className={cn("w-72 max-w-(--available-width) max-h-(--available-height) overflow-auto wrap-anywhere rounded-lg border border-border bg-popover p-4 text-sm text-popover-foreground shadow-lg", className)} {...props} />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  )
}
