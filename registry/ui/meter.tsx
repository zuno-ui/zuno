"use client"

import { useId } from "react"
import { Meter as BaseMeter } from "@base-ui/react/meter"
import { cn } from "@/lib/utils"

export function Meter({ className, children, ...props }: Omit<BaseMeter.Root.Props, "className"> & { className?: string }) {
  const reading = useId()
  return (
    <BaseMeter.Root aria-describedby={reading} className={cn("grid w-full grid-cols-[minmax(0,1fr)_auto] wrap-anywhere items-center gap-2 text-sm text-foreground", className)} {...props}>
      {children && <BaseMeter.Label className="font-medium">{children}</BaseMeter.Label>}
      <BaseMeter.Value id={reading} className="col-start-2 tabular-nums text-muted-foreground" />
      <BaseMeter.Track className="col-span-2 h-2 overflow-hidden rounded-full bg-muted">
        <BaseMeter.Indicator className="h-full rounded-full bg-primary" />
      </BaseMeter.Track>
    </BaseMeter.Root>
  )
}
