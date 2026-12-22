"use client"

import type { ReactNode } from "react"
import { CodeBlock } from "@zuno/showcase"
import { Tabs, TabsList, TabsTab, TabsPanel } from "@/components/ui/tabs"

export function GuideDemo({ title, source, filename, command, children }: {
  title: string; source: string; filename: string; command: string; children: ReactNode
}) {
  return (
    <Tabs variant="segmented" defaultValue="preview" className="mt-5">
      <TabsList aria-label={title + " example"}>
        <TabsTab value="preview">Preview</TabsTab>
        <TabsTab value="code">Code</TabsTab>
        <TabsTab value="install">Install</TabsTab>
      </TabsList>
      <TabsPanel value="preview" keepMounted className="overflow-hidden rounded-xl border border-border bg-background text-foreground">
        {children}
      </TabsPanel>
      <TabsPanel value="code"><CodeBlock filename={filename} code={source} /></TabsPanel>
      <TabsPanel value="install"><CodeBlock filename="Terminal" language="bash" code={command} /></TabsPanel>
    </Tabs>
  )
}
