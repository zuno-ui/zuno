"use client"

import { useEffect, useState } from "react"
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

type Option = { value: string; label: string }
type Page = { items: Option[]; nextCursor?: string }
const defaults = {
  loading: "Loading…",
  error: "Could not load options. Press Enter to retry.",
  empty: "No results.",
  retry: "Retry",
  more: "Load more",
}

type AsyncComboboxProps = {
  id?: string
  messages?: Partial<typeof defaults> & { clear?: string; trigger?: string; suggestions?: string }
  label: string
  loadOptions: (query: string, signal: AbortSignal, cursor?: string) => Promise<Page>
  value?: Option | null
  defaultValue?: Option | null
  onValueChange?: (value: Option | null) => void
  name?: string
  disabled?: boolean
  placeholder?: string
  debounceMs?: number
  className?: string
}

export function AsyncCombobox({
  label, id, messages, loadOptions, placeholder, debounceMs = 200, className, ...props
}: AsyncComboboxProps) {
  const text = { ...defaults, ...messages }
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [cursor, setCursor] = useState<string>()
  const [page, setPage] = useState<Page>({ items: [] })
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading")
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    if (!open) return
    const controller = new AbortController()
    const { signal } = controller
    setStatus("loading")
    if (cursor === undefined) setPage({ items: [] })
    const timer = setTimeout(async () => {
      try {
        const result = await loadOptions(query, signal, cursor)
        if (signal.aborted) return
        setPage(previous => {
          const items = cursor === undefined ? result.items : [...previous.items, ...result.items]
          return { ...result, items: [...new Map(items.map(item => [item.value, item])).values()] }
        })
        setStatus("ready")
      } catch {
        if (!signal.aborted) setStatus("error")
      }
    }, cursor === undefined ? debounceMs : 0)
    return () => { clearTimeout(timer); controller.abort() }
  }, [open, query, cursor, retry, debounceMs, loadOptions])

  return (
    <Combobox<Option> {...props} items={page.items} filter={null}
      isItemEqualToValue={(a, b) => a.value === b.value}
      onItemHighlighted={(item, details) => {
        // Tab leaves a combobox. Keyboard users can page without leaving the input.
        if (details.reason === "keyboard" && item && item === page.items.at(-1) && status === "ready" && page.nextCursor !== undefined) {
          setCursor(page.nextCursor)
        }
      }}
      onOpenChange={next => {
        setOpen(next)
        if (!next) { setQuery(""); setCursor(undefined) }
      }}
      onInputValueChange={(text, details) => {
        if (details.reason === "input-change" || details.reason === "input-clear") {
          setQuery(text)
          setCursor(undefined)
        }
      }}>
      <ComboboxInput id={id} aria-label={label} clearLabel={text.clear} triggerLabel={text.trigger} placeholder={placeholder} className={className} showClear
        onKeyDown={event => {
          if (open && status === "error" && event.key === "Enter" && !event.nativeEvent.isComposing) {
            event.preventDefault()
            event.preventBaseUIHandler()
            setRetry(count => count + 1)
          }
        }}
      />
      <ComboboxContent className="wrap-anywhere" suggestionsLabel={text.suggestions}>
        <ComboboxList aria-label={label} aria-busy={status === "loading"}>
          {(item: Option) => <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>}
        </ComboboxList>
        <div role="status" className="p-2 text-sm text-muted-foreground empty:hidden">
          {status === "loading" ? text.loading : status === "error" ? text.error : !page.items.length ? text.empty : null}
        </div>
        {status !== "loading" && (status === "error" || page.nextCursor !== undefined) && (
          <button type="button" className="w-full rounded-md p-2 text-sm hover:bg-accent focus-visible:outline-ring"
            onMouseDown={event => event.preventDefault()}
            onClick={() => status === "error" ? setRetry(count => count + 1) : setCursor(page.nextCursor)}>
            {status === "error" ? text.retry : text.more}
          </button>
        )}
      </ComboboxContent>
    </Combobox>
  )
}
