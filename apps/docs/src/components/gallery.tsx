"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Tabs } from "@base-ui/react/tabs"
import { Form } from "@base-ui/react/form"
import { Showcase, CopyButton, CodeBlock, catalog, catalogByName } from "@zuno/showcase"
import { groupCatalog } from "@/components/catalog-groups"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldControl, FieldDescription, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Container } from "@/kit/container"
import { Stack } from "@/kit/stack"
import { Cluster } from "@/kit/cluster"
import { ResponsiveGrid } from "@/kit/responsive-grid"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Icon } from "@/components/ui/icon"
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, breadcrumbLinkClass } from "@/components/ui/breadcrumb"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { NativeSelect, NativeSelectOption, NativeSelectOptGroup } from "@/components/ui/native-select"
import { Item, ItemGroup, ItemSeparator, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemHeader, ItemFooter } from "@/components/ui/item"
import { TypographyH1, TypographyH2, TypographyH3, TypographyH4, TypographyP, TypographyLead, TypographySmall, TypographyMuted, TypographyBlockquote, TypographyInlineCode, TypographyList, typography } from "@/components/ui/typography"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis, paginationLinkClass, paginationRange } from "@/components/ui/pagination"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { DirectionProvider } from "@/components/ui/direction"
import { InputGroup, InputGroupInput, InputGroupTextarea, InputGroupAddon, InputGroupText, InputGroupButton } from "@/components/ui/input-group"
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandGroupLabel, CommandCollection, CommandItem, CommandSeparator, CommandShortcut, CommandDialog } from "@/components/ui/command"
import { Label } from "@/components/ui/label"
import { Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyActions } from "@/components/ui/empty"
import { Alert, AlertContent, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { PageHeader, PageHeaderContent, PageHeaderHeading, PageHeaderDescription, PageHeaderActions } from "@/kit/page-header"
import { FormSection, FormSectionHeader, FormSectionTitle, FormSectionDescription, FormSectionContent } from "@/kit/form-section"
import { StatusBadge } from "@/kit/status-badge"
import { NumberInput } from "@/kit/number-input"
import { FileUpload } from "@/kit/file-upload"
import { InlineEdit } from "@/kit/inline-edit"
import { CodeBlock as KitCodeBlock } from "@/kit/code-block"
import { TagInput } from "@/kit/tag-input"
import { AsyncCombobox } from "@/kit/async-combobox"
import { Listbox, ListboxLabel, ListboxList, ListboxItem } from "@/components/ui/listbox"
import { Autocomplete, AutocompleteInput, AutocompleteContent, AutocompleteEmpty, AutocompleteList, AutocompleteItem } from "@/components/ui/autocomplete"
import { Meter } from "@/components/ui/meter"
import { PreviewCard, PreviewCardTrigger, PreviewCardContent } from "@/components/ui/preview-card"
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/ui/toolbar"
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@/components/ui/menubar"
import { SelectFilterProvider, SelectList, SelectInput, SelectEmpty } from "@/components/ui/select"
import { DropdownMenuFilterProvider, DropdownMenuList, DropdownMenuInput, DropdownMenuEmpty } from "@/components/ui/dropdown-menu"
import { PasswordInput } from "@/kit/password-input"
import { SearchInput } from "@/kit/search-input"
import { CopyButton as KitCopyButton } from "@/kit/copy-button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Tabs as UiTabs, TabsList, TabsTab, TabsPanel } from "@/components/ui/tabs"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { DatePicker, DateRangePicker } from "@/kit/date-picker"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible"
import { Calendar } from "@/components/ui/calendar"
import { Combobox, ComboboxInput, ComboboxChips, ComboboxChip, ComboboxChipsInput, ComboboxValue, ComboboxContent, ComboboxList, ComboboxItem, ComboboxEmpty, ComboboxGroup, ComboboxGroupLabel, ComboboxCollection } from "@/components/ui/combobox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Slider, SliderLabel, SliderValue } from "@/components/ui/slider"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Drawer, DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription } from "@/components/ui/drawer"
import { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarFooter, SidebarSeparator, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuBadge, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton } from "@/components/ui/sidebar"
import { InputOTP } from "@/components/ui/input-otp"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, navigationMenuTriggerClass } from "@/components/ui/navigation-menu"
import { Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription, PopoverClose } from "@/components/ui/popover"
import { Dialog, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogTrigger, AlertDialogClose, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription } from "@/components/ui/alert-dialog"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Select, SelectValue, SelectGroup, SelectTrigger, SelectContent, SelectItem, SelectGroupLabel, SelectSeparator } from "@/components/ui/select"
import { ToastProvider, Toaster, useToast } from "@/components/ui/toast"
import { DescriptionList, DescriptionListItem, DescriptionListTerm, DescriptionListDetails } from "@/kit/description-list"
import { SectionHeader, SectionHeaderContent, SectionHeaderTitle, SectionHeaderDescription, SectionHeaderMeta, SectionHeaderActions } from "@/kit/section-header"
import { StatCard, StatCardHeader, StatCardLabel, StatCardValue, StatCardFooter, StatCardTrend } from "@/kit/stat-card"
import { SaveIndicator } from "@/kit/save-indicator"
import { DataToolbar, DataToolbarFilters, DataToolbarActions, DataToolbarCount, DataToolbarDensity, DataToolbarFilterList, DataToolbarFilter } from "@/kit/data-toolbar"
import { BulkActionsBar } from "@/kit/bulk-actions-bar"
import { ComparisonTable } from "@/kit/comparison-table"
import { Timeline, TimelineItem, TimelineHeader, TimelineTitle, TimelineTime, TimelineDescription, TimelineDetails } from "@/kit/timeline"
import { UserMenu, UserMenuTrigger, UserMenuContent, UserMenuHeader, UserMenuItem, UserMenuGroup, UserMenuSeparator } from "@/kit/user-menu"
import { WorkspaceSwitcher } from "@/kit/workspace-switcher"
import { CommandPalette } from "@/kit/command-palette"
import { PageNavigation } from "@/kit/page-navigation"
import { Stepper } from "@/kit/stepper"
import { SplitLayout, SplitLayoutMain, SplitLayoutAside, SplitLayoutTrigger } from "@/kit/split-layout"
import { ConfirmAction } from "@/kit/confirm-action"
import { ConnectionStatus } from "@/kit/connection-status"

const ui = {
  NumberInput,
  FileUpload, InlineEdit, CodeBlock: KitCodeBlock,
  TagInput,
  AsyncCombobox,
  Listbox, ListboxLabel, ListboxList, ListboxItem,
  Autocomplete, AutocompleteInput, AutocompleteContent, AutocompleteEmpty, AutocompleteList, AutocompleteItem,
  Meter,
  PreviewCard, PreviewCardTrigger, PreviewCardContent,
  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem,
  Toolbar, ToolbarButton, ToolbarSeparator,
  Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem,
  SelectFilterProvider, SelectList, SelectInput, SelectEmpty,
  DropdownMenuFilterProvider, DropdownMenuList, DropdownMenuInput, DropdownMenuEmpty,
  UserMenu, UserMenuTrigger, UserMenuContent, UserMenuHeader, UserMenuItem, UserMenuGroup, UserMenuSeparator, WorkspaceSwitcher, CommandPalette, PageNavigation, Stepper, SplitLayout, SplitLayoutMain, SplitLayoutAside, SplitLayoutTrigger, DataToolbar, DataToolbarFilters, DataToolbarActions, DataToolbarCount, DataToolbarDensity, DataToolbarFilterList, DataToolbarFilter, BulkActionsBar, ComparisonTable, Timeline, TimelineItem, TimelineHeader, TimelineTitle, TimelineTime, TimelineDescription, TimelineDetails, ConnectionStatus, ConfirmAction, SaveIndicator, StatCard, StatCardHeader, StatCardLabel, StatCardValue, StatCardFooter, StatCardTrend, SectionHeader, SectionHeaderContent, SectionHeaderTitle, SectionHeaderDescription, SectionHeaderMeta, SectionHeaderActions, DescriptionList, DescriptionListItem, DescriptionListTerm, DescriptionListDetails, Input, Textarea, Button, Form, Field, FieldLabel, FieldControl, FieldDescription, FieldError, Container, Stack, Cluster, ResponsiveGrid, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Badge, Separator, Skeleton, Spinner, Icon, Label, Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, breadcrumbLinkClass, Kbd, KbdGroup, NativeSelect, NativeSelectOption, NativeSelectOptGroup, Item, ItemGroup, ItemSeparator, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemHeader, ItemFooter, TypographyH1, TypographyH2, TypographyH3, TypographyH4, TypographyP, TypographyLead, TypographySmall, TypographyMuted, TypographyBlockquote, TypographyInlineCode, TypographyList, typography, Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis, paginationLinkClass, paginationRange, ButtonGroup, ButtonGroupSeparator, AspectRatio, DirectionProvider, Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyActions, Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption, Alert, AlertContent, AlertTitle, AlertDescription, PageHeader, PageHeaderContent, PageHeaderHeading, PageHeaderDescription, PageHeaderActions, FormSection, FormSectionHeader, FormSectionTitle, FormSectionDescription, FormSectionContent, StatusBadge, PasswordInput, SearchInput, CopyButton: KitCopyButton, RadioGroup, RadioGroupItem, Checkbox, Switch, Tabs: UiTabs, TabsList, TabsTab, TabsPanel, Avatar, AvatarImage, AvatarFallback, TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, Accordion, AccordionItem, AccordionTrigger, AccordionContent, Collapsible, CollapsibleTrigger, CollapsibleContent, Calendar, DatePicker, DateRangePicker, Combobox, ComboboxInput, ComboboxChips, ComboboxChip, ComboboxChipsInput, ComboboxValue, ComboboxContent, ComboboxList, ComboboxItem, ComboboxEmpty, ComboboxGroup, ComboboxGroupLabel, ComboboxCollection, Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandGroupLabel, CommandCollection, CommandItem, CommandSeparator, CommandShortcut, CommandDialog, ScrollArea, Slider, SliderLabel, SliderValue, Progress, ProgressLabel, ProgressValue, Toggle, ToggleGroup, ToggleGroupItem, InputOTP, InputGroup, InputGroupInput, InputGroupTextarea, InputGroupAddon, InputGroupText, InputGroupButton, NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, navigationMenuTriggerClass, Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription, PopoverClose, Drawer, DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription, Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, SidebarProvider, Sidebar, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarFooter, SidebarSeparator, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuBadge, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton, Dialog, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription, AlertDialog, AlertDialogTrigger, AlertDialogClose, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription, DropdownMenu, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, Select, SelectValue, SelectGroup, SelectTrigger, SelectContent, SelectItem, SelectGroupLabel, SelectSeparator, ToastProvider, Toaster, useToast }

type Review = { status: string; reviewed?: string }
type Deps = { npm: string[]; zuno: string[] }

function ComponentDetail({ component, source, deps, review }: { component: string; source: string; deps: Deps; review?: Review }) {
  const details = catalogByName[component]
  const hasStates = Boolean(details.states && details.states.length)
  const [packageManager, setPackageManager] = useState("npm")
  const installCommands: Record<string, string> = {
    bun: "bunx zunoui@beta add " + component,
    npm: "npx zunoui@beta add " + component,
    pnpm: "pnpm dlx zunoui@beta add " + component,
    yarn: "yarn dlx zunoui@beta add " + component,
  }

  const articleRef = useRef<HTMLElement>(null)
  const [activeSection, setActiveSection] = useState("preview")
  useEffect(() => {
    const article = articleRef.current
    if (!article) return
    const sections = Array.from(article.querySelectorAll<HTMLElement>("section[id]"))
    let frame = 0
    function update() {
      frame = 0
      let current = sections[0]?.id ?? "preview"
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 140) current = section.id
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections.at(-1)?.id ?? current
      }
      setActiveSection(current)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(article)
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    update()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])
  return <div className="docs-detail-layout">
    <article ref={articleRef} className="docs-detail">
      <div className="docs-breadcrumb"><Link href="/components">Components</Link><span>/</span>{details.title}</div>
      <header className="docs-detail-header"><h1 aria-live="polite">{details.title}</h1>
        {review && <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="secondary" className="capitalize">{review.status}</Badge>
          {review.reviewed && <span>Reviewed <time dateTime={review.reviewed}>{review.reviewed}</time></span>}
        </div>}
        <p>{details.description}</p>{details.reference && <a href={"https://base-ui.com/react/components/" + details.reference} target="_blank" rel="noreferrer" className="docs-detail-reference">Base UI reference ↗</a>}{details.upstream && <a href={details.upstream.url} target="_blank" rel="noreferrer" className="docs-detail-reference">{details.upstream.name} reference ↗</a>}</header>
      <nav className="docs-detail-jump" aria-label="Component sections"><a href="#preview" aria-current={activeSection === "preview" ? "location" : undefined}>Preview</a><a href="#installation" aria-current={activeSection === "installation" ? "location" : undefined}>Installation</a><a href="#dependencies" aria-current={activeSection === "dependencies" ? "location" : undefined}>Dependencies</a><a href="#examples" aria-current={activeSection === "examples" ? "location" : undefined}>Examples</a><a href="#properties" aria-current={activeSection === "properties" ? "location" : undefined}>API reference</a>{hasStates && <a href="#states" aria-current={activeSection === "states" ? "location" : undefined}>States</a>}<a href="#accessibility" aria-current={activeSection === "accessibility" ? "location" : undefined}>Accessibility</a></nav>
      <section id="preview" data-component={component} className="docs-detail-demo" aria-label={details.title + " demo"}>
        <UiTabs defaultValue="preview" className="gap-4">
          <TabsList aria-label="Component view">
            <TabsTab value="preview">Preview</TabsTab><TabsTab value="usage">Usage</TabsTab><TabsTab value="source">Source</TabsTab>
          </TabsList>
          <TabsPanel value="preview" keepMounted className="zuno-preview-panel"><h2 className="sr-only">{details.title} preview</h2><div className="showcase-preview"><div className="docs-demo-content">{details.preview(ui)}</div></div></TabsPanel>
          <TabsPanel value="usage" className="zuno-preview-panel"><CodeBlock filename={component + "-example.tsx"} code={details.usage} /></TabsPanel>
          <TabsPanel value="source" className="zuno-preview-panel"><CodeBlock filename={component + ".tsx"} code={source} /></TabsPanel>
        </UiTabs>
      </section>
      <section id="installation" className="docs-guide"><h2>Installation</h2>
        <p>Run it from the root of a project already set up with <code>zunoui init</code>.</p>
        <Tabs.Root value={packageManager} onValueChange={value => setPackageManager(String(value))} className="docs-install-tabs">
          <div className="docs-install-toolbar">
            <Tabs.List className="docs-install-managers" aria-label="Package manager">{Object.keys(installCommands).map(manager => <Tabs.Tab key={manager} value={manager}>{manager}</Tabs.Tab>)}</Tabs.List>
            <CopyButton key={packageManager} text={installCommands[packageManager]} label="Copy install command" iconOnly />
          </div>
          {Object.entries(installCommands).map(([manager, command]) => <Tabs.Panel key={manager} value={manager} tabIndex={-1} className="zuno-preview-panel"><pre className="docs-install-command" tabIndex={0}><code><span aria-hidden="true" className="docs-install-prompt">$ </span><span className="docs-install-executable">{command.split(" ")[0]}</span>{" " + command.split(" ").slice(1, -2).join(" ")} <span className="docs-install-action">add</span> {component}</code></pre></Tabs.Panel>)}
        </Tabs.Root>
      </section>
      <section id="dependencies" className="docs-guide"><h2>Dependencies</h2>
        <p>What <code>add {component}</code> installs alongside the component. The CLI skips any you already have in a compatible version.</p>
        <div className="docs-deps">
          {deps.zuno.length > 0 && <div className="docs-deps-group"><h3>Zuno UI registry</h3><ul>{deps.zuno.map(dep => { const short = dep.replace("@zuno/", ""); return <li key={dep}>{catalogByName[short] ? <Link href={"/components/" + short}><code>{dep}</code></Link> : <code>{dep}</code>}</li> })}</ul></div>}
          {deps.npm.length > 0 && <div className="docs-deps-group"><h3>npm</h3><ul>{deps.npm.map(dep => <li key={dep}><code>{dep}</code></li>)}</ul></div>}
        </div>
      </section>
      <section id="examples" className="docs-detail-examples"><Showcase ui={ui} component={component} /></section>
      <section id="properties" className="docs-guide"><h2>API reference</h2><p>{details.apiNote ?? (details.reference ? "Keeps the props, events and refs of the matching Base UI primitive, plus Zuno UI's styles." : details.upstream ? `Keeps the props of ${details.upstream.name}, plus Zuno UI's styles; the table lists the ones you use most.` : "Forwards props and ref to the container element; it only adds composition utilities.")}</p><div className="docs-property-scroll" role="region" aria-label="Component props" tabIndex={0}><table><thead><tr><th scope="col">Prop</th><th scope="col">Type</th><th scope="col">Default</th></tr></thead><tbody>{details.properties.map(([name, type, defaultValue, description]) => <tr key={name}><th scope="row"><div className="docs-property-name"><code>{name}</code><details className="docs-property-info"><summary aria-label={"Description of " + name}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg></summary><p>{description}</p></details></div></th><td><span className="docs-property-label" aria-hidden="true">Type</span><code>{type}</code></td><td><span className="docs-property-label" aria-hidden="true">Default</span>{defaultValue === "—" ? <span className="docs-property-empty">—</span> : <code>{defaultValue}</code>}</td></tr>)}</tbody></table></div></section>
      {hasStates && <section id="states" className="docs-guide"><h2>States</h2><p>The states that apply to this component and their visual treatment.</p><div className="docs-property-scroll" role="region" aria-label="Component states" tabIndex={0}><table><thead><tr><th scope="col">State</th><th scope="col">Treatment</th></tr></thead><tbody>{details.states!.map(([state, treatment]) => <tr key={state}><th scope="row">{state}</th><td>{treatment}</td></tr>)}</tbody></table></div></section>}
      <section id="accessibility" className="docs-guide"><h2>Accessibility</h2>
        {details.accessibility.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </section>
    </article>
    <div className="docs-detail-toc"><nav aria-label={details.title + " sections"}>
      <p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" /></svg>On this page</p>
      <ul>
        <li><a href="#preview" aria-current={activeSection === "preview" ? "location" : undefined}>Preview</a></li>
        <li><a href="#installation" aria-current={activeSection === "installation" ? "location" : undefined}>Installation</a></li>
        <li><a href="#dependencies" aria-current={activeSection === "dependencies" ? "location" : undefined}>Dependencies</a></li>
        <li><a href="#examples" aria-current={activeSection === "examples" ? "location" : undefined}>Examples</a></li>
        <li><a href="#properties" aria-current={activeSection === "properties" ? "location" : undefined}>API reference</a></li>
        {hasStates && <li><a href="#states" aria-current={activeSection === "states" ? "location" : undefined}>States</a></li>}
        <li><a href="#accessibility" aria-current={activeSection === "accessibility" ? "location" : undefined}>Accessibility</a></li>
      </ul>
    </nav></div>
  </div>
}

export function Gallery({ component, source = "", deps = { npm: [], zuno: [] }, review }: { component?: string; source?: string; deps?: Deps; review?: Review }) {
  const [query, setQuery] = useState("")
  const searchRef = useRef<HTMLInputElement>(null)
  if (component) return <ComponentDetail key={component} component={component} source={source} deps={deps} review={review} />
  const command = "npx zunoui@beta init"
  const needle = query.trim().toLowerCase()
  const groups = groupCatalog(catalog.filter(entry => !needle || (entry.name + " " + entry.title + " " + entry.description).toLowerCase().includes(needle)))
  return <>
    <div className="docs-breadcrumb">Library <span>/</span> Components</div>
    <section className="docs-hero">
      <h1 className="showcase-title">Small details.<br /><span>Better interfaces.</span></h1>
      <p className="showcase-intro">A collection of carefully built, accessible components ready to make your own. Explore, try them out and find your next piece.</p>
      <div className="docs-hero-actions"><Link href="/docs" className="docs-primary-link">Start building <span aria-hidden="true">↗</span></Link><span className="docs-tech-label">Base UI inside. Zuno UI outside.</span></div>
    </section>
    <div className="docs-command"><span className="docs-command-dollar" aria-hidden="true">$</span><code>{command}</code><CopyButton text={command} /></div>
    <div className="docs-catalog-toolbar">
      <div className="docs-catalog-search">
        <Label htmlFor="catalog-search">Search components</Label>
        <InputGroup className="min-h-12" aria-label="Component search">
          <InputGroupAddon><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></svg></InputGroupAddon>
          <InputGroupInput ref={searchRef} id="catalog-search" type="search" value={query} onValueChange={setQuery} onKeyDown={event => { if (event.key === "Escape") setQuery("") }} placeholder="Find a component…" className="[&::-webkit-search-cancel-button]:hidden" />
          <InputGroupAddon align="inline-end">
            <InputGroupText role="status" aria-atomic="true"><Badge variant="secondary">{groups.reduce((total, group) => total + group.entries.length, 0)} <span className="showcase-sr-only">components found</span></Badge></InputGroupText>
            {query && <InputGroupButton aria-label="Clear search" onClick={() => { setQuery(""); searchRef.current?.focus() }}>Clear <Kbd aria-hidden="true">Esc</Kbd></InputGroupButton>}
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
    {groups.map(group => <section key={group.label} className="docs-catalog-group" aria-labelledby={"group-" + group.label.toLowerCase().replaceAll(" ", "-")}>
      <div className="docs-catalog-group-heading"><h2 id={"group-" + group.label.toLowerCase().replaceAll(" ", "-")}>{group.label}</h2><span>{group.entries.length}</span></div>
      <div className="docs-catalog-grid">{group.entries.map(entry => <Link key={entry.name} href={"/components/" + entry.name} className="docs-catalog-card"><h3>{entry.title}</h3><p>{entry.description}</p><span>{entry.examples.length} {entry.examples.length === 1 ? "example" : "examples"} →</span></Link>)}</div>
    </section>)}
    {!groups.length && <p className="docs-catalog-empty" role="status">No components match “{query}”.</p>}
    <div className="docs-bottom-note"><span aria-hidden="true">✳</span><div><h2>A catalog that grows with you.</h2><p>These are Zuno UI's first components. Every addition ships with real examples and its source code.</p></div><Link href="/docs">Learn the basics ↗</Link></div>
  </>
}
