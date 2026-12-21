import React, { useState } from "react"
import { createRoot } from "react-dom/client"
import { NumberInput } from "@/components/number-input"
import { AsyncCombobox } from "@/components/async-combobox"
import { TagInput } from "@/components/tag-input"
import { Autocomplete, AutocompleteInput, AutocompleteContent, AutocompleteList, AutocompleteItem, AutocompleteEmpty } from "@/components/ui/autocomplete"
import { Listbox, ListboxLabel, ListboxList, ListboxItem } from "@/components/ui/listbox"
import { Meter } from "@/components/ui/meter"
import { PreviewCard, PreviewCardTrigger, PreviewCardContent } from "@/components/ui/preview-card"
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar"
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar"
import "./settings.css"

let failed = false
async function load(query: string, signal: AbortSignal, cursor?: string) {
  if (query === "retry" && !failed) {
    failed = true
    throw new Error("Offline")
  }
  if (query === "slow") {
    document.body.dataset.started = "true"
    await new Promise(resolve => setTimeout(resolve, 450))
    document.body.dataset.aborted = String(signal.aborted)
  }
  const results = ["Berlin", "Boston", "Madrid", "Montréal"]
  const labels = query === "retry" || query === "slow" ? [query] : results.filter(city => city.toLowerCase().includes(query.toLowerCase()))
  const items = labels.slice(cursor ? 2 : 0, cursor ? 4 : 2).map(label => ({ label, value: label }))
  return { items, nextCursor: labels.length > 2 && !cursor ? "2" : undefined }
}

function Settings() {
  const [notice, setNotice] = useState("")
  const announce = (message: string) => () => setNotice(message)
  return (
    <form className="mx-auto grid max-w-sm gap-3 bg-background p-4 text-foreground"
      onSubmit={event => { event.preventDefault(); setNotice("Saved") }}>
      <header aria-live="polite">
        <h1>Project settings</h1>
        {notice && <p>{notice}</p>}
      </header>
      <label htmlFor="seats">Team seats</label>
      <NumberInput id="seats" name="seats" min={-5} max={5} defaultValue={4} step={0.5} locale="en-US" />
      <label htmlFor="tags">Skills</label>
      <TagInput id="tags" name="skills" label="Skills" defaultValue={["Design"]} maxTags={2} />
      <label htmlFor="city">City</label>
      <AsyncCombobox id="city" name="city" label="City" messages={{ suggestions: "City suggestions" }} loadOptions={load} debounceMs={20} />
      {/* Keep the following labels visible under the four city results and the job suggestion. */}
      <label htmlFor="job" className="mt-36">Job title</label>
      <Autocomplete items={["Designer", "Developer", "Writer"]}>
        <AutocompleteInput id="job" className="mb-12" />
        <AutocompleteContent suggestionsLabel="Job title suggestions">
          <AutocompleteEmpty>No titles found</AutocompleteEmpty>
          <AutocompleteList className="empty:hidden">{(title: string) => <AutocompleteItem key={title} value={title}>{title}</AutocompleteItem>}</AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <Listbox multiple defaultValue={["Email"]}>
        <ListboxLabel>Notifications</ListboxLabel>
        <ListboxList>
          <ListboxItem value="Email">Email</ListboxItem>
          <ListboxItem value="Push">Push</ListboxItem>
          <ListboxItem value="SMS" disabled>SMS</ListboxItem>
        </ListboxList>
      </Listbox>
      <Meter value={68}>Storage used</Meter>
      <PreviewCard>
        <PreviewCardTrigger href="#plan" className="underline">Plan details</PreviewCardTrigger>
        <PreviewCardContent>Includes five seats.</PreviewCardContent>
      </PreviewCard>
      <ContextMenu>
        <ContextMenuTrigger tabIndex={0} className="rounded-md border border-input p-2">
          Project report
          <button type="button" onClick={announce("Printed")} className="ms-3 underline">Print report</button>
        </ContextMenuTrigger>
        <ContextMenuContent><ContextMenuItem onClick={announce("Printed")}>Print</ContextMenuItem></ContextMenuContent>
      </ContextMenu>
      <Toolbar aria-label="History">
        <ToolbarButton onClick={announce("Undone")}>Undo</ToolbarButton>
        <ToolbarSeparator />
        <ToolbarButton onClick={announce("Redone")}>Redo</ToolbarButton>
      </Toolbar>
      <Menubar aria-label="Project">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent><MenubarItem onClick={announce("Exported")}>Export</MenubarItem></MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent><MenubarItem onClick={announce("Expanded")}>Expand</MenubarItem></MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p id="plan">Plan includes five seats.</p>
    </form>
  )
}

createRoot(document.getElementById("root")!).render(<Settings />)
