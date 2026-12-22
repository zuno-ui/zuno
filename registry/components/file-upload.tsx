"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type State = "uploading" | "uploaded" | "failed" | "cancelled" | "invalid"
type Entry = { id: number; file: File; state: State }
const defaults = {
  uploading: "Uploading…", uploaded: "Uploaded", failed: "Upload failed", cancelled: "Cancelled",
  invalid: "Check file type and size", retry: "Retry", cancel: "Cancel", remove: "Remove",
  drop: "or drop files here",
}

export type FileUploadProps = {
  label: string
  upload: (file: File, signal: AbortSignal) => Promise<void>
  accept?: string
  maxBytes?: number
  disabled?: boolean
  messages?: Partial<typeof defaults>
  className?: string
}

function accepts(file: File, accept: string) {
  return accept.toLowerCase().split(",").some(part => {
    const rule = part.trim()
    if (!rule) return false
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule)
    return rule.endsWith("/*") ? file.type.startsWith(rule.slice(0, -1)) : file.type === rule
  })
}

export function FileUpload({ label, upload, accept, maxBytes = Infinity, disabled, messages, className }: FileUploadProps) {
  const text = { ...defaults, ...messages }
  const [entries, setEntries] = useState<Entry[]>([])
  const [dragging, setDragging] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const nextId = useRef(0)
  const active = useRef(new Map<number, AbortController>())

  useEffect(() => {
    const requests = active.current
    return () => {
      for (const request of requests.values()) request.abort()
      requests.clear()
    }
  }, [])

  function mark(id: number, state: State) {
    setEntries(rows => rows.map(row => row.id === id ? { ...row, state } : row))
  }

  async function start({ id, file, state }: Entry) {
    const request = new AbortController()
    active.current.set(id, request)
    if (state !== "uploading") mark(id, "uploading")
    try {
      await upload(file, request.signal)
      if (!request.signal.aborted) mark(id, "uploaded")
    } catch {
      if (!request.signal.aborted) mark(id, "failed")
    } finally {
      if (active.current.get(id) === request) active.current.delete(id)
    }
  }

  function add(files: FileList) {
    if (disabled) return
    const rows = Array.from(files, (file): Entry => ({
      file, id: nextId.current++,
      state: file.size > maxBytes || (accept && !accepts(file, accept)) ? "invalid" : "uploading",
    }))
    setEntries(previous => [...previous, ...rows])
    for (const row of rows) if (row.state === "uploading") void start(row)
  }

  return (
    <div className={cn("grid min-w-0 gap-2 text-sm", className)}>
      <label
        className={cn("relative flex flex-wrap items-center justify-center gap-2 rounded-xl border border-dashed border-input p-6 text-muted-foreground focus-within:outline-2 focus-within:outline-ring",
          dragging && "border-ring bg-accent", disabled && "opacity-50")}
        onDragOver={event => { event.preventDefault(); if (!disabled) setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={event => { event.preventDefault(); setDragging(false); add(event.dataTransfer.files) }}
      >
        <input type="file" multiple ref={input} accept={accept} disabled={disabled}
          className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          onChange={event => {
            if (event.target.files) add(event.target.files)
            event.target.value = ""
          }} />
        <span className="font-medium text-foreground underline underline-offset-4">{label}</span>
        <span aria-hidden="true">{text.drop}</span>
      </label>
      <div aria-live="polite" className="min-w-0">
        {entries.length > 0 && <ul role="list" className="grid gap-2">
          {entries.map(row => {
            const { id, file, state } = row
            const busy = state === "uploading"
            return (
              <li key={id} className="flex flex-wrap items-center gap-2">
                <div className="min-w-0 flex-1 wrap-anywhere">
                  {file.name}
                  <p className={state === "failed" || state === "invalid" ? "text-zuno-error" : "text-muted-foreground"}>{text[state]}</p>
                </div>
                {(state === "failed" || state === "cancelled") &&
                  <Button type="button" size="sm" variant="outline" disabled={disabled} aria-label={text.retry + " " + file.name}
                    onClick={() => { input.current?.focus(); void start(row) }}>{text.retry}</Button>}
                {/* A transfer can finish between pointer down and up. Never reuse Cancel as Remove. */}
                <Button key={busy ? "cancel" : "remove"} type="button" size="sm" variant="ghost" disabled={disabled}
                  aria-label={(busy ? text.cancel : text.remove) + " " + file.name}
                  onClick={() => {
                    if (busy) {
                      active.current.get(id)?.abort()
                      active.current.delete(id)
                      mark(id, "cancelled")
                    } else {
                      setEntries(rows => rows.filter(item => item.id !== id))
                    }
                    input.current?.focus()
                  }}>{busy ? text.cancel : text.remove}</Button>
              </li>
            )
          })}
        </ul>}
      </div>
    </div>
  )
}
