"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type TagInputProps = {
  label: string
  id?: string
  messages?: {
    added?: (tag: string) => string
    removed?: (tag: string) => string
    duplicate?: string
    limit?: (count: number) => string
    remove?: (tag: string) => string
  }
  name?: string
  value?: readonly string[]
  defaultValue?: readonly string[]
  onValueChange?: (tags: string[]) => void
  maxTags?: number
  disabled?: boolean
  placeholder?: string
  className?: string
}

export function TagInput({
  label, id, messages, name, value, defaultValue = [], onValueChange, maxTags = Infinity,
  disabled, placeholder, className,
}: TagInputProps) {
  const [local, setLocal] = useState(defaultValue)
  const [draft, setDraft] = useState("")
  const [message, setMessage] = useState("")
  const tags = value ?? local

  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const form = input.current?.form
    function reset(event: Event) {
      queueMicrotask(() => {
        if (event.defaultPrevented) return
        setLocal(defaultValue)
        setDraft("")
        setMessage("")
      })
    }
    form?.addEventListener("reset", reset)
    return () => form?.removeEventListener("reset", reset)
  }, [defaultValue])

  function update(next: string[], notice: string) {
    if (value === undefined) setLocal(next)
    setMessage(notice)
    onValueChange?.(next)
  }

  function remove(tag: string) {
    update(tags.filter(item => item !== tag), messages?.removed?.(tag) ?? `Removed ${tag}.`)
    input.current?.focus()
  }

  return (
    <div>
      <div className={cn(
        "flex min-h-11 flex-wrap items-center gap-1 rounded-lg border border-input bg-[light-dark(transparent,var(--muted))] p-1.5 text-foreground",
        "focus-within:border-ring focus-within:outline-2 focus-within:outline-ring/50 has-disabled:opacity-50",
        className
      )}>
        {tags.map(tag => (
          <span key={tag} className="flex min-w-0 max-w-full items-center rounded-md bg-muted ps-2 text-sm">
            <span className="min-w-0 wrap-anywhere">{tag}</span>
            <button type="button" disabled={disabled} aria-label={messages?.remove?.(tag) ?? `Remove ${tag}`}
              className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              onClick={() => remove(tag)}>
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
            {name && <input type="hidden" disabled={disabled} name={name} value={tag} />}
          </span>
        ))}
        <input
          ref={input}
          disabled={disabled}
          value={draft}
          onChange={event => { setDraft(event.target.value); setMessage("") }}
          className="min-w-16 flex-1 bg-transparent p-1 text-base outline-none placeholder:text-muted-foreground"
          id={id}
          aria-label={label}
          placeholder={tags.length ? undefined : placeholder}
          onKeyDown={event => {
            if (event.nativeEvent.isComposing) return
            if (event.key === "Backspace" && !draft && tags.length && !event.repeat) {
              event.preventDefault()
              remove(tags[tags.length - 1])
              return
            }
            if (!["Enter", ","].includes(event.key)) return
            const tag = draft.trim()
            if (!tag && event.key === "Enter") return
            event.preventDefault()
            if (!tag) return
            if (tags.some(item => item.toLowerCase() === tag.toLowerCase())) {
              setMessage(messages?.duplicate ?? "Tag already added.")
            } else if (tags.length >= maxTags) {
              setMessage(messages?.limit?.(maxTags) ?? `Maximum of ${maxTags} tags reached.`)
            } else {
              update([...tags, tag], messages?.added?.(tag) ?? `Added ${tag}.`)
              setDraft("")
            }
          }}
        />
      </div>
      <div role="status" className="wrap-anywhere text-sm text-muted-foreground">{message}</div>
    </div>
  )
}
