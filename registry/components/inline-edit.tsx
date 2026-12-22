"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { inputStyles } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export type InlineEditProps = {
  label: string
  value?: string
  defaultValue?: string
  onSave?: (value: string) => void | Promise<void>
  validate?: (value: string) => string | undefined
  disabled?: boolean
  messages?: { edit?: string; save?: string; cancel?: string; failed?: string }
  className?: string
}

export function InlineEdit({ label, value, defaultValue = "", onSave, validate, disabled, messages, className }: InlineEditProps) {
  const [local, setLocal] = useState(defaultValue)
  const [draft, setDraft] = useState<string>()
  const [error, setError] = useState<string>()
  const [saving, setSaving] = useState(false)
  const current = value ?? local
  const editing = draft !== undefined
  const id = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const restore = useRef(false)

  useEffect(() => {
    if (editing) {
      input.current?.focus()
      input.current?.select()
      restore.current = true
    } else if (restore.current) {
      trigger.current?.focus()
      restore.current = false
    }
  }, [editing])

  function close() {
    setDraft(undefined)
    setError(undefined)
  }

  async function save() {
    if (draft === undefined || saving || disabled) return
    const message = validate?.(draft)
    if (message) {
      setError(message)
      input.current?.focus()
      return
    }
    setSaving(true)
    try {
      await onSave?.(draft)
      if (value === undefined) setLocal(draft)
      close()
    } catch {
      setError(messages?.failed ?? "Could not save. Try again.")
      input.current?.focus()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={cn("grid min-w-0 gap-2 text-sm", className)}>
      <span id={id} className="font-medium">{label}</span>
      {editing ? (
        <div className="flex flex-wrap items-center gap-2" onKeyDown={event => {
          if (event.nativeEvent.isComposing) return
          if (event.key === "Escape" || (event.key === "Enter" && event.target === input.current)) {
            event.preventDefault()
            event.stopPropagation()
            if (!saving) event.key === "Escape" ? close() : void save()
          }
        }}>
          <input ref={input} value={draft} disabled={disabled} readOnly={saving}
            className={cn(inputStyles, "min-w-0 flex-[1_1_10rem]")}
            aria-labelledby={id} aria-invalid={!!error} aria-describedby={error ? id + "-error" : undefined}
            onChange={event => { setDraft(event.target.value); setError(undefined) }} />
          <Button type="button" loading={saving} disabled={disabled} onClick={save}>{messages?.save ?? "Save"}</Button>
          <Button type="button" variant="ghost" disabled={disabled || saving} onClick={close}>{messages?.cancel ?? "Cancel"}</Button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <span className="wrap-anywhere">{current || "—"}</span>
          <Button ref={trigger} type="button" variant="outline" disabled={disabled}
            aria-label={(messages?.edit ?? "Edit") + " " + label} onClick={() => setDraft(current)}>{messages?.edit ?? "Edit"}</Button>
        </div>
      )}
      {error && <p role="alert" id={id + "-error"} className="text-zuno-error">{error}</p>}
    </div>
  )
}
