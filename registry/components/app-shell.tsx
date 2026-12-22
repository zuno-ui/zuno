"use client"

import { useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export type AppShellProps = {
  brand: ReactNode
  links: readonly { label: string; href: string }[]
  current: string
  actions?: ReactNode
  children: ReactNode
  menuLabel?: string
}

export function AppShell({ brand, links, current, children, actions, menuLabel = "Workspace menu" }: AppShellProps) {
  const [open, setOpen] = useState(false)
  const navigation = (
    <nav aria-label={menuLabel} className="flex flex-col gap-1 text-sm">
      {links.map(({ href, label }) => (
        <a key={href} href={href} aria-current={current === href ? "page" : undefined} onClick={() => setOpen(false)}
          className="rounded-md px-3 py-2 text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground">
          {label}
        </a>
      ))}
    </nav>
  )
  return (
    <div className="@container min-w-0 wrap-anywhere bg-background text-foreground">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <div className="font-semibold tracking-tight">{brand}</div>
        {actions}
      </header>
      <Collapsible open={open} onOpenChange={setOpen} className="border-b border-border p-3 @2xl:hidden">
        <CollapsibleTrigger render={<Button type="button" variant="outline" className="w-full" />}>
          {menuLabel}
        </CollapsibleTrigger>
        <CollapsibleContent hiddenUntilFound={false}><div className="pt-2">{navigation}</div></CollapsibleContent>
      </Collapsible>
      <div className="grid grid-cols-1 @2xl:grid-cols-[11rem_minmax(0,1fr)]">
        <div className="hidden border-e border-border p-3 @2xl:block">{navigation}</div>
        <div className="min-w-0 p-4 @2xl:p-6">{children}</div>
      </div>
    </div>
  )
}
