"use client"

import { useState, type ReactNode } from "react"
import { CopyButton } from "@/components/copy-button"
import { Toggle } from "@/components/ui/toggle"
import { cn } from "@/lib/utils"

export type CodeBlockProps = {
  code: string
  filename: string
  language?: string
  highlighted?: ReactNode
  defaultWrap?: boolean
  copyLabel?: string
  wrapLabel?: string
  className?: string
}

// Supply pre-rendered tokens as children of <code>. Copy always uses the original text.
export function CodeBlock({ code, filename, language, highlighted, defaultWrap = false,
  copyLabel = "Copy code", wrapLabel = "Wrap lines", className }: CodeBlockProps) {
  const [wrap, setWrap] = useState(defaultWrap)
  return (
    <figure className={cn("min-w-0 overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)}>
      <figcaption className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2 text-sm">
        <span className="me-auto min-w-0 wrap-anywhere font-medium">{filename}</span>
        {language && <span className="text-xs text-muted-foreground">{language}</span>}
        <Toggle size="sm" pressed={wrap} onPressedChange={setWrap}>{wrapLabel}</Toggle>
        <CopyButton size="sm" variant="ghost" value={code} label={copyLabel} />
      </figcaption>
      <pre tabIndex={0} dir="ltr" className={cn("overflow-auto p-4 text-sm leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        wrap && "whitespace-pre-wrap wrap-anywhere")}><code>{highlighted ?? code}</code></pre>
    </figure>
  )
}
