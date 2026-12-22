"use client"

import { Fragment, useEffect, useId, useRef, useState, type ComponentType, type ComponentProps, type ReactNode, type ReactElement, type SVGProps } from "react"
import type { DateRange, DayPickerProps } from "react-day-picker"
import { es } from "react-day-picker/locale"
import { controlPaths, meta, type ComponentMeta, type ExampleMeta } from "./catalog-meta"
export { meta, componentNames, metaByName } from "./catalog-meta"
export type { ComponentMeta, ExampleMeta } from "./catalog-meta"

// Client render closures for the catalog, keyed by component name / example id.
// Pure metadata lives in catalog-meta.ts so Server Components can read it without a client boundary.

type ComboboxZone = { value: string; items: string[] }
type CommandAction = { value: string; label: string; shortcut?: string; disabled?: boolean }
type CommandSection = { value: string; items: CommandAction[] }
type DatePickerDemoProps = { id?: string; placeholder?: string; disabled?: boolean; locale?: DayPickerProps["locale"]; formatOptions?: Intl.DateTimeFormatOptions; calendarProps?: Omit<DayPickerProps, "mode" | "selected" | "onSelect" | "required" | "locale">; className?: string; "aria-label"?: string; "aria-describedby"?: string; "aria-invalid"?: boolean }

type DemoPart = ComponentType<{ children: ReactNode }>
type DemoAction = ComponentType<{ children: ReactNode; onClick: () => void }>
type DemoSearch = ComponentType<{ "aria-label": string; placeholder?: string }>
type DemoFilter = ComponentType<{ children: ReactNode; autoHighlight?: boolean }>

export type DemoComponents = {
  NumberInput: ComponentType<{ min?: number; max?: number; defaultValue?: number; "aria-label": string }>
  FileUpload: ComponentType<{ label: string; upload: (file: File, signal: AbortSignal) => Promise<void>; accept?: string; maxBytes?: number }>
  InlineEdit: ComponentType<{ label: string; defaultValue: string; validate?: (value: string) => string | undefined; onSave?: (value: string) => Promise<void>; messages?: { failed: string }; className?: string }>
  CodeBlock: ComponentType<{ filename: string; code: string; language?: string; defaultWrap?: boolean }>
  TagInput: ComponentType<{ label: string; placeholder?: string; maxTags?: number; defaultValue?: string[] }>
  AsyncCombobox: ComponentType<{ label: string; placeholder?: string; loadOptions: typeof loadCities }>
  Listbox: ComponentType<{ children: ReactNode; defaultValue: string[]; multiple: true }>
  ListboxLabel: DemoPart
  ListboxList: DemoPart
  ListboxItem: ComponentType<{ value: string; children: ReactNode }>
  Autocomplete: ComponentType<{ items: string[]; children: ReactNode }>
  AutocompleteInput: DemoSearch
  AutocompleteContent: DemoPart
  AutocompleteEmpty: DemoPart
  AutocompleteList: ComponentType<{ children: (item: string) => ReactNode }>
  AutocompleteItem: ComponentType<{ value: string; children: ReactNode }>
  Meter: ComponentType<{ value: number; children: ReactNode }>
  PreviewCard: DemoPart
  PreviewCardTrigger: ComponentType<{ href: string; className?: string; children: ReactNode }>
  PreviewCardContent: DemoPart
  Toolbar: ComponentType<{ "aria-label": string; children: ReactNode }>
  ToolbarButton: DemoAction
  ToolbarSeparator: ComponentType
  ContextMenu: DemoPart
  ContextMenuTrigger: ComponentType<{ tabIndex: number; className?: string; children: ReactNode }>
  ContextMenuContent: DemoPart
  ContextMenuItem: DemoAction
  Menubar: ComponentType<{ "aria-label": string; children: ReactNode }>
  MenubarMenu: DemoPart
  MenubarTrigger: DemoPart
  MenubarContent: DemoPart
  MenubarItem: DemoAction
  SelectFilterProvider: DemoFilter
  SelectInput: DemoSearch
  SelectEmpty: DemoPart
  SelectList: DemoPart
  DropdownMenuFilterProvider: DemoFilter
  DropdownMenuInput: DemoSearch
  DropdownMenuEmpty: DemoPart
  DropdownMenuList: DemoPart
  Input: ComponentType<ComponentProps<"input">>
  Textarea: ComponentType<ComponentProps<"textarea">>
  Button: ComponentType<ComponentProps<"button"> & { variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link"; size?: "sm" | "default" | "lg" | "icon"; loading?: boolean; render?: ReactElement }>
  Form: ComponentType<{ children: ReactNode; className?: string; onSubmit?: ComponentProps<"form">["onSubmit"] }>
  Field: ComponentType<{ children: ReactNode; name?: string; invalid?: boolean; disabled?: boolean }>
  FieldLabel: ComponentType<{ children: ReactNode }>
  FieldControl: ComponentType<ComponentProps<"input">>
  FieldDescription: ComponentType<{ children: ReactNode }>
  FieldError: ComponentType<{ children: ReactNode; match?: "valueMissing" | "typeMismatch" }>
  Container: ComponentType<ComponentProps<"div"> & { size?: "reading" | "form" | "content" | "dashboard" }>
  Stack: ComponentType<ComponentProps<"div"> & { gap?: "2" | "4" | "6" | "8"; align?: "start" | "center" | "stretch" }>
  Cluster: ComponentType<ComponentProps<"div"> & { gap?: "2" | "3" | "4"; align?: "start" | "center" | "between" }>
  ResponsiveGrid: ComponentType<ComponentProps<"div"> & { min?: string; gap?: "4" | "6" | "8" }>
  Card: ComponentType<ComponentProps<"div">>
  CardHeader: ComponentType<ComponentProps<"div">>
  CardTitle: ComponentType<ComponentProps<"h3">>
  CardDescription: ComponentType<ComponentProps<"p">>
  CardContent: ComponentType<ComponentProps<"div">>
  CardFooter: ComponentType<ComponentProps<"div">>
  Badge: ComponentType<ComponentProps<"span"> & { variant?: "default" | "secondary" | "outline" | "destructive" }>
  Separator: ComponentType<ComponentProps<"div"> & { orientation?: "horizontal" | "vertical"; decorative?: boolean }>
  Skeleton: ComponentType<ComponentProps<"div">>
  Spinner: ComponentType<ComponentProps<"svg"> & { label?: string }>
  Icon: ComponentType<Omit<ComponentProps<"svg">, "children"> & { icon: ComponentType<SVGProps<SVGSVGElement>>; size?: "xs" | "sm" | "md" | "lg" | "xl"; label?: string }>
  Label: ComponentType<ComponentProps<"label">>
  Breadcrumb: ComponentType<ComponentProps<"nav">>
  BreadcrumbList: ComponentType<ComponentProps<"ol">>
  BreadcrumbItem: ComponentType<ComponentProps<"li">>
  BreadcrumbLink: ComponentType<ComponentProps<"a">>
  BreadcrumbPage: ComponentType<ComponentProps<"span">>
  BreadcrumbSeparator: ComponentType<ComponentProps<"li">>
  BreadcrumbEllipsis: ComponentType<ComponentProps<"span"> & { label?: string }>
  breadcrumbLinkClass: string
  Kbd: ComponentType<ComponentProps<"kbd"> & { label?: string }>
  KbdGroup: ComponentType<ComponentProps<"kbd">>
  NativeSelect: ComponentType<ComponentProps<"select">>
  NativeSelectOption: ComponentType<ComponentProps<"option">>
  NativeSelectOptGroup: ComponentType<ComponentProps<"optgroup">>
  Item: ComponentType<ComponentProps<"div"> & { variant?: "default" | "outline" | "muted"; size?: "default" | "sm"; render?: ReactElement }>
  ItemGroup: ComponentType<ComponentProps<"ul">>
  ItemSeparator: ComponentType<ComponentProps<"li">>
  ItemMedia: ComponentType<ComponentProps<"div"> & { variant?: "default" | "icon" | "image" }>
  ItemContent: ComponentType<ComponentProps<"div">>
  ItemTitle: ComponentType<ComponentProps<"div">>
  ItemDescription: ComponentType<ComponentProps<"p">>
  ItemActions: ComponentType<ComponentProps<"div">>
  ItemHeader: ComponentType<ComponentProps<"div">>
  ItemFooter: ComponentType<ComponentProps<"div">>
  TypographyH1: ComponentType<ComponentProps<"h1">>
  TypographyH2: ComponentType<ComponentProps<"h2">>
  TypographyH3: ComponentType<ComponentProps<"h3">>
  TypographyH4: ComponentType<ComponentProps<"h4">>
  TypographyP: ComponentType<ComponentProps<"p">>
  TypographyLead: ComponentType<ComponentProps<"p">>
  TypographySmall: ComponentType<ComponentProps<"small">>
  TypographyMuted: ComponentType<ComponentProps<"p">>
  TypographyBlockquote: ComponentType<ComponentProps<"blockquote">>
  TypographyInlineCode: ComponentType<ComponentProps<"code">>
  TypographyList: ComponentType<ComponentProps<"ul"> & { ordered?: boolean }>
  typography: Record<"h1" | "h2" | "h3" | "h4" | "p" | "lead" | "small" | "muted" | "caption" | "blockquote" | "code" | "list", string>
  Pagination: ComponentType<ComponentProps<"nav">>
  PaginationContent: ComponentType<ComponentProps<"ul">>
  PaginationItem: ComponentType<ComponentProps<"li">>
  PaginationLink: ComponentType<ComponentProps<"a"> & { isActive?: boolean }>
  PaginationPrevious: ComponentType<ComponentProps<"a"> & { label?: string; disabled?: boolean }>
  PaginationNext: ComponentType<ComponentProps<"a"> & { label?: string; disabled?: boolean }>
  PaginationEllipsis: ComponentType<ComponentProps<"span"> & { label?: string }>
  paginationLinkClass: string
  paginationRange: (page: number, total: number, siblings?: number) => (number | "ellipsis")[]
  ButtonGroup: ComponentType<ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }>
  ButtonGroupSeparator: ComponentType<ComponentProps<"div">>
  AspectRatio: ComponentType<ComponentProps<"div"> & { ratio?: number }>
  DirectionProvider: ComponentType<{ children?: ReactNode; direction?: "ltr" | "rtl" }>
  Empty: ComponentType<ComponentProps<"div">>
  EmptyMedia: ComponentType<ComponentProps<"div">>
  EmptyTitle: ComponentType<ComponentProps<"h3">>
  EmptyDescription: ComponentType<ComponentProps<"p">>
  EmptyActions: ComponentType<ComponentProps<"div">>
  Table: ComponentType<ComponentProps<"table"> & { density?: "comfortable" | "compact"; containerProps?: ComponentProps<"div"> }>
  TableHeader: ComponentType<ComponentProps<"thead">>
  TableBody: ComponentType<ComponentProps<"tbody">>
  TableFooter: ComponentType<ComponentProps<"tfoot">>
  TableRow: ComponentType<ComponentProps<"tr"> & { "data-state"?: string }>
  TableHead: ComponentType<ComponentProps<"th">>
  TableCell: ComponentType<ComponentProps<"td">>
  TableCaption: ComponentType<ComponentProps<"caption">>
  Alert: ComponentType<ComponentProps<"div"> & { variant?: "default" | "success" | "warning" | "info" | "destructive" }>
  AlertContent: ComponentType<ComponentProps<"div">>
  AlertTitle: ComponentType<ComponentProps<"div">>
  AlertDescription: ComponentType<ComponentProps<"div">>
  PageHeader: ComponentType<ComponentProps<"div">>
  PageHeaderContent: ComponentType<ComponentProps<"div">>
  PageHeaderHeading: ComponentType<ComponentProps<"h1">>
  PageHeaderDescription: ComponentType<ComponentProps<"p">>
  PageHeaderActions: ComponentType<ComponentProps<"div">>
  FormSection: ComponentType<ComponentProps<"fieldset">>
  FormSectionHeader: ComponentType<ComponentProps<"div">>
  FormSectionTitle: ComponentType<ComponentProps<"legend">>
  FormSectionDescription: ComponentType<ComponentProps<"p">>
  FormSectionContent: ComponentType<ComponentProps<"div">>
  StatusBadge: ComponentType<ComponentProps<"span"> & { status?: "neutral" | "success" | "warning" | "info" | "error"; indicator?: boolean }>
  PasswordInput: ComponentType<ComponentProps<"input">>
  SearchInput: ComponentType<ComponentProps<"input"> & { loading?: boolean; onClear?: () => void }>
  CopyButton: ComponentType<ComponentProps<"button"> & { value: string; label?: string }>
  RadioGroup: ComponentType<{ children?: ReactNode; className?: string; defaultValue?: string; value?: string; onValueChange?: (value: unknown) => void; disabled?: boolean; name?: string; "aria-label"?: string; "aria-labelledby"?: string }>
  RadioGroupItem: ComponentType<{ id?: string; value: string; disabled?: boolean; className?: string; "aria-describedby"?: string }>
  Checkbox: ComponentType<{ id?: string; className?: string; defaultChecked?: boolean; checked?: boolean; onCheckedChange?: (checked: boolean) => void; indeterminate?: boolean; disabled?: boolean; name?: string; value?: string; "aria-label"?: string }>
  Switch: ComponentType<{ id?: string; className?: string; defaultChecked?: boolean; checked?: boolean; onCheckedChange?: (checked: boolean) => void; disabled?: boolean; name?: string; "aria-label"?: string }>
  Tabs: ComponentType<{ children: ReactNode; className?: string; defaultValue?: string; value?: string; onValueChange?: (value: string) => void; variant?: "segmented" | "underline" | "ghost" | "solid"; shape?: "rounded" | "pill"; indicatorPosition?: "bottom" | "top" }>
  TabsList: ComponentType<{ children: ReactNode; className?: string; "aria-label"?: string }>
  TabsTab: ComponentType<{ children: ReactNode; value: string; className?: string; disabled?: boolean }>
  TabsPanel: ComponentType<{ children: ReactNode; value: string; className?: string; keepMounted?: boolean }>
  Avatar: ComponentType<{ children?: ReactNode; className?: string; size?: "sm" | "default" | "lg" }>
  AvatarImage: ComponentType<{ src?: string; alt?: string; className?: string }>
  AvatarFallback: ComponentType<{ children?: ReactNode; className?: string }>
  TooltipProvider: ComponentType<{ children?: ReactNode }>
  Tooltip: ComponentType<{ children?: ReactNode }>
  TooltipTrigger: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  TooltipContent: ComponentType<{ children?: ReactNode; className?: string; side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"; align?: "start" | "center" | "end"; sideOffset?: number }>
  Accordion: ComponentType<{ children?: ReactNode; className?: string; defaultValue?: string[]; multiple?: boolean }>
  AccordionItem: ComponentType<{ children?: ReactNode; className?: string; value: string; disabled?: boolean }>
  AccordionTrigger: ComponentType<{ children?: ReactNode; className?: string; headingLevel?: 2 | 3 | 4 | 5 | 6 }>
  AccordionContent: ComponentType<{ children?: ReactNode; className?: string }>
  Collapsible: ComponentType<{ children?: ReactNode; className?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }>
  CollapsibleTrigger: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  CollapsibleContent: ComponentType<{ children?: ReactNode; className?: string; hiddenUntilFound?: boolean }>
  Calendar: ComponentType<DayPickerProps>
  DatePicker: ComponentType<DatePickerDemoProps & { value?: Date; defaultValue?: Date; onValueChange?: (date: Date | undefined) => void; name?: string }>
  DateRangePicker: ComponentType<DatePickerDemoProps & { value?: DateRange; defaultValue?: DateRange; onValueChange?: (range: DateRange | undefined) => void }>
  Combobox: ComponentType<{ children?: ReactNode; items?: readonly string[] | readonly ComboboxZone[]; multiple?: boolean; defaultValue?: string | string[] | null }>
  ComboboxInput: ComponentType<{ id?: string; placeholder?: string; className?: string; showTrigger?: boolean; showClear?: boolean; "aria-label"?: string; "aria-invalid"?: boolean; disabled?: boolean }>
  ComboboxChips: ComponentType<{ children?: ReactNode; className?: string }>
  ComboboxChip: ComponentType<{ children?: ReactNode; className?: string }>
  ComboboxChipsInput: ComponentType<{ placeholder?: string; className?: string; "aria-label"?: string }>
  ComboboxValue: ComponentType<{ children?: ((value: string[]) => ReactNode) }>
  ComboboxContent: ComponentType<{ children?: ReactNode; className?: string }>
  ComboboxList: ComponentType<{ children?: ReactNode | ((item: string) => ReactNode) | ((group: ComboboxZone) => ReactNode); className?: string }>
  ComboboxItem: ComponentType<{ children?: ReactNode; value: string; className?: string; disabled?: boolean }>
  ComboboxEmpty: ComponentType<{ children?: ReactNode; className?: string }>
  ComboboxGroup: ComponentType<{ children?: ReactNode; items?: readonly string[] }>
  ComboboxGroupLabel: ComponentType<{ children?: ReactNode; className?: string }>
  ComboboxCollection: ComponentType<{ children: (item: string) => ReactNode }>
  Command: ComponentType<{ children?: ReactNode; className?: string; items?: readonly CommandAction[] | readonly CommandSection[] }>
  CommandInput: ComponentType<{ placeholder?: string; className?: string; "aria-label"?: string }>
  CommandList: ComponentType<{ children?: ((item: CommandAction) => ReactNode) | ((group: CommandSection) => ReactNode); className?: string }>
  CommandEmpty: ComponentType<{ children?: ReactNode; className?: string }>
  CommandGroup: ComponentType<{ children?: ReactNode; items?: readonly CommandAction[] }>
  CommandGroupLabel: ComponentType<{ children?: ReactNode; className?: string }>
  CommandCollection: ComponentType<{ children: (item: CommandAction) => ReactNode }>
  CommandItem: ComponentType<{ children?: ReactNode; value: CommandAction; className?: string; disabled?: boolean; onClick?: () => void }>
  CommandSeparator: ComponentType<{ className?: string }>
  CommandShortcut: ComponentType<ComponentProps<"span">>
  CommandDialog: ComponentType<{ children?: ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void; title?: string; className?: string }>
  ScrollArea: ComponentType<{ children?: ReactNode; className?: string; orientation?: "vertical" | "horizontal" | "both"; "aria-label"?: string }>
  Slider: ComponentType<{ children?: ReactNode; className?: string; defaultValue?: number | number[]; value?: number | number[]; min?: number; max?: number; step?: number; disabled?: boolean; format?: Intl.NumberFormatOptions; thumbLabels?: string[] }>
  SliderLabel: ComponentType<{ children?: ReactNode; className?: string }>
  SliderValue: ComponentType<{ className?: string }>
  Progress: ComponentType<{ children?: ReactNode; className?: string; value: number | null; getAriaValueText?: (formattedValue: string | null, value: number | null) => string }>
  ProgressLabel: ComponentType<{ children?: ReactNode; className?: string }>
  ProgressValue: ComponentType<{ className?: string }>
  Toggle: ComponentType<{ children?: ReactNode; className?: string; variant?: "default" | "outline"; size?: "sm" | "default" | "lg"; pressed?: boolean; defaultPressed?: boolean; disabled?: boolean; "aria-label"?: string }>
  ToggleGroup: ComponentType<{ children?: ReactNode; className?: string; variant?: "default" | "outline"; size?: "sm" | "default" | "lg"; multiple?: boolean; orientation?: "horizontal" | "vertical"; defaultValue?: string[]; "aria-label"?: string }>
  ToggleGroupItem: ComponentType<{ children?: ReactNode; className?: string; value: string; disabled?: boolean; "aria-label"?: string }>
  InputOTP: ComponentType<{ id?: string; className?: string; length: number; groups?: number[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; onValueComplete?: (value: string) => void; validationType?: "numeric" | "alpha" | "alphanumeric" | "none"; normalizeValue?: (value: string) => string; invalid?: boolean; describedBy?: string; disabled?: boolean }>
  InputGroup: ComponentType<ComponentProps<"div">>
  InputGroupInput: ComponentType<ComponentProps<"input">>
  InputGroupTextarea: ComponentType<Omit<ComponentProps<"textarea">, "onChange"> & { onValueChange?: (value: string) => void }>
  InputGroupAddon: ComponentType<ComponentProps<"div"> & { align?: "inline-start" | "inline-end" | "block-start" | "block-end" }>
  InputGroupText: ComponentType<ComponentProps<"span">>
  InputGroupButton: ComponentType<ComponentProps<"button"> & { variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link"; size?: "sm" | "default" | "lg" | "icon" }>
  NavigationMenu: ComponentType<{ children?: ReactNode; className?: string; "aria-label"?: string }>
  NavigationMenuList: ComponentType<{ children?: ReactNode; className?: string }>
  NavigationMenuItem: ComponentType<{ children?: ReactNode; className?: string }>
  NavigationMenuTrigger: ComponentType<{ children?: ReactNode; className?: string }>
  NavigationMenuContent: ComponentType<{ children?: ReactNode; className?: string }>
  NavigationMenuLink: ComponentType<{ children?: ReactNode; className?: string; href?: string; active?: boolean; onClick?: ComponentProps<"a">["onClick"] }>
  navigationMenuTriggerClass: string
  Popover: ComponentType<{ children?: ReactNode; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }>
  PopoverTrigger: ComponentType<{ children?: ReactNode; render?: ReactElement; openOnHover?: boolean }>
  PopoverContent: ComponentType<{ children?: ReactNode; className?: string; side?: "top" | "right" | "bottom" | "left"; align?: "start" | "center" | "end"; sideOffset?: number }>
  PopoverHeader: ComponentType<ComponentProps<"div">>
  PopoverTitle: ComponentType<{ children?: ReactNode; className?: string }>
  PopoverDescription: ComponentType<{ children?: ReactNode; className?: string }>
  PopoverClose: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  Drawer: ComponentType<{ children?: ReactNode; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }>
  DrawerTrigger: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  DrawerClose: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  DrawerContent: ComponentType<{ children?: ReactNode; className?: string; showClose?: boolean }>
  DrawerHeader: ComponentType<ComponentProps<"div">>
  DrawerFooter: ComponentType<ComponentProps<"div">>
  DrawerTitle: ComponentType<{ children?: ReactNode; className?: string }>
  DrawerDescription: ComponentType<{ children?: ReactNode; className?: string }>
  Sheet: ComponentType<{ children?: ReactNode; side?: "top" | "right" | "bottom" | "left"; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }>
  SheetTrigger: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  SheetClose: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  SheetContent: ComponentType<{ children?: ReactNode; className?: string; showClose?: boolean }>
  SheetHeader: ComponentType<ComponentProps<"div">>
  SheetFooter: ComponentType<ComponentProps<"div">>
  SheetTitle: ComponentType<{ children?: ReactNode; className?: string }>
  SheetDescription: ComponentType<{ children?: ReactNode; className?: string }>
  SidebarProvider: ComponentType<ComponentProps<"div"> & { defaultOpen?: boolean; open?: boolean; onOpenChange?: (open: boolean) => void; shortcut?: string | false }>
  Sidebar: ComponentType<ComponentProps<"nav"> & { side?: "start" | "end"; collapsible?: "offcanvas" | "icon" | "none" }>
  SidebarTrigger: ComponentType<ComponentProps<"button">>
  SidebarInset: ComponentType<ComponentProps<"main"> & { render?: ReactElement }>
  SidebarHeader: ComponentType<ComponentProps<"div">>
  SidebarContent: ComponentType<ComponentProps<"div">>
  SidebarFooter: ComponentType<ComponentProps<"div">>
  SidebarSeparator: ComponentType<ComponentProps<"div">>
  SidebarGroup: ComponentType<ComponentProps<"div">>
  SidebarGroupLabel: ComponentType<ComponentProps<"div">>
  SidebarMenu: ComponentType<ComponentProps<"ul">>
  SidebarMenuItem: ComponentType<ComponentProps<"li">>
  SidebarMenuButton: ComponentType<ComponentProps<"button"> & { isActive?: boolean; size?: "default" | "sm"; tooltip?: ReactNode; render?: ReactElement }>
  SidebarMenuBadge: ComponentType<ComponentProps<"span">>
  SidebarMenuSub: ComponentType<ComponentProps<"ul">>
  SidebarMenuSubItem: ComponentType<ComponentProps<"li">>
  SidebarMenuSubButton: ComponentType<ComponentProps<"button"> & { isActive?: boolean; render?: ReactElement }>
  Dialog: ComponentType<{ children?: ReactNode; dismissible?: boolean }>
  DialogTrigger: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  DialogClose: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  DialogContent: ComponentType<{ children?: ReactNode; className?: string; size?: "sm" | "default" | "lg"; showClose?: boolean }>
  DialogHeader: ComponentType<{ children?: ReactNode; className?: string }>
  DialogFooter: ComponentType<{ children?: ReactNode; className?: string }>
  DialogTitle: ComponentType<{ children?: ReactNode; className?: string }>
  DialogDescription: ComponentType<{ children?: ReactNode; className?: string }>
  AlertDialog: ComponentType<{ children?: ReactNode }>
  AlertDialogTrigger: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  AlertDialogClose: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  AlertDialogContent: ComponentType<{ children?: ReactNode; className?: string }>
  AlertDialogHeader: ComponentType<{ children?: ReactNode; className?: string }>
  AlertDialogFooter: ComponentType<{ children?: ReactNode; className?: string }>
  AlertDialogTitle: ComponentType<{ children?: ReactNode; className?: string }>
  AlertDialogDescription: ComponentType<{ children?: ReactNode; className?: string }>
  DropdownMenu: ComponentType<{ children?: ReactNode }>
  DropdownMenuTrigger: ComponentType<{ children?: ReactNode; render?: ReactElement }>
  DropdownMenuContent: ComponentType<{ children?: ReactNode; className?: string; align?: "start" | "center" | "end" }>
  DropdownMenuItem: ComponentType<{ children?: ReactNode; className?: string; onClick?: () => void; disabled?: boolean }>
  DropdownMenuLabel: ComponentType<{ children?: ReactNode; className?: string }>
  DropdownMenuSeparator: ComponentType<{ className?: string }>
  Select: ComponentType<{ children?: ReactNode; defaultValue?: string; value?: string; onValueChange?: (value: string | null, eventDetails: unknown) => void; name?: string; disabled?: boolean }>
  SelectTrigger: ComponentType<{ "aria-label"?: string; children?: ReactNode; className?: string }>
  SelectValue: ComponentType<{ placeholder?: string; className?: string }>
  SelectContent: ComponentType<{ children?: ReactNode; className?: string; sideOffset?: number }>
  SelectItem: ComponentType<{ children?: ReactNode; value: string; className?: string; disabled?: boolean }>
  SelectGroup: ComponentType<{ children?: ReactNode }>
  SelectGroupLabel: ComponentType<{ children?: ReactNode; className?: string }>
  SelectSeparator: ComponentType<{ className?: string }>
  ToastProvider: ComponentType<{ children?: ReactNode }>
  Toaster: ComponentType<{ className?: string; "aria-label"?: string }>
  useToast: () => { add: (options: { title?: ReactNode; description?: ReactNode; type?: string; timeout?: number }) => string; close: (id?: string) => void }
  DescriptionList: ComponentType<ComponentProps<"dl"> & { layout?: "stacked" | "inline"; divided?: boolean }>
  DescriptionListItem: ComponentType<ComponentProps<"div">>
  DescriptionListTerm: ComponentType<ComponentProps<"dt">>
  DescriptionListDetails: ComponentType<ComponentProps<"dd">>
  SectionHeader: ComponentType<ComponentProps<"div">>
  SectionHeaderContent: ComponentType<ComponentProps<"div">>
  SectionHeaderTitle: ComponentType<ComponentProps<"h2"> & { level?: 2 | 3 | 4 }>
  SectionHeaderDescription: ComponentType<ComponentProps<"p">>
  SectionHeaderMeta: ComponentType<ComponentProps<"div">>
  SectionHeaderActions: ComponentType<ComponentProps<"div">>
  StatCard: ComponentType<ComponentProps<"div">>
  StatCardHeader: ComponentType<ComponentProps<"div">>
  StatCardLabel: ComponentType<ComponentProps<"p">>
  StatCardValue: ComponentType<ComponentProps<"p">>
  StatCardFooter: ComponentType<ComponentProps<"div">>
  StatCardTrend: ComponentType<ComponentProps<"span"> & { direction: "up" | "down" | "flat"; sentiment?: "positive" | "negative" | "neutral" }>
  SaveIndicator: ComponentType<ComponentProps<"span"> & { status: "idle" | "dirty" | "saving" | "saved" | "error" }>
  ConfirmAction: ComponentType<{ title: ReactNode; description?: ReactNode; children?: ReactNode; onConfirm: () => unknown; trigger?: ReactElement; open?: boolean; onOpenChange?: (open: boolean) => void; confirmLabel?: ReactNode; cancelLabel?: ReactNode; destructive?: boolean; errorMessage?: ReactNode | ((error: unknown) => ReactNode) }>
  ConnectionStatus: ComponentType<ComponentProps<"span"> & { status: "connected" | "connecting" | "degraded" | "disconnected" }>
  DataToolbar: ComponentType<ComponentProps<"div">>
  DataToolbarFilters: ComponentType<ComponentProps<"div">>
  DataToolbarActions: ComponentType<ComponentProps<"div">>
  DataToolbarCount: ComponentType<ComponentProps<"p">>
  DataToolbarDensity: ComponentType<{ value: "comfortable" | "compact"; onValueChange: (value: "comfortable" | "compact") => void; labels?: Record<"comfortable" | "compact", string>; className?: string; "aria-label"?: string }>
  DataToolbarFilterList: ComponentType<ComponentProps<"ul">>
  DataToolbarFilter: ComponentType<Omit<ComponentProps<"li">, "children"> & { children: ReactNode; onRemove: () => void; removeLabel?: string }>
  BulkActionsBar: ComponentType<ComponentProps<"div"> & { count: number; onClear: () => void; label?: (count: number) => ReactNode; clearLabel?: ReactNode }>
  ComparisonTable: ComponentType<{ caption: ReactNode; columns: { key: string; label: ReactNode; description?: ReactNode }[]; rows?: { label: ReactNode; description?: ReactNode; values: Record<string, ReactNode> }[]; groups?: { label: ReactNode; rows: { label: ReactNode; description?: ReactNode; values: Record<string, ReactNode> }[] }[]; highlight?: string; dimensionLabel?: ReactNode; includedLabel?: string; excludedLabel?: string; density?: "comfortable" | "compact"; className?: string }>
  UserMenu: ComponentType<{ children?: ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void }>
  UserMenuTrigger: ComponentType<{ user: { name: string; email?: string; image?: string }; compact?: boolean; label?: string; className?: string }>
  UserMenuContent: ComponentType<{ children?: ReactNode; className?: string; side?: "top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"; align?: "start" | "center" | "end" }>
  UserMenuHeader: ComponentType<{ user: { name: string; email?: string; image?: string }; children?: ReactNode; className?: string }>
  UserMenuItem: ComponentType<{ children?: ReactNode; className?: string; onClick?: () => void; disabled?: boolean }>
  UserMenuGroup: ComponentType<{ children?: ReactNode }>
  UserMenuSeparator: ComponentType<{ className?: string }>
  WorkspaceSwitcher: ComponentType<{ workspaces: { id: string; name: string; description?: string; logo?: ReactNode }[]; value: string; onSwitch: (workspace: { id: string; name: string }) => unknown; label?: string; searchPlaceholder?: string; emptyMessage?: ReactNode; errorMessage?: ReactNode | ((error: unknown) => ReactNode); footer?: ReactNode; className?: string }>
  CommandPalette: ComponentType<{ commands: { id: string; label: string; group?: string; keywords?: string[]; shortcut?: string; disabled?: boolean; onSelect: () => void }[]; open?: boolean; onOpenChange?: (open: boolean) => void; hotkey?: string | false; title?: string; placeholder?: string; emptyMessage?: ReactNode }>
  PageNavigation: ComponentType<Omit<ComponentProps<"nav">, "children"> & { items: { id: string; label: ReactNode; level?: 2 | 3 }[]; offset?: number; title?: ReactNode }>
  Stepper: ComponentType<Omit<ComponentProps<"nav">, "children"> & { steps: { id: string; label: ReactNode; description?: ReactNode; error?: boolean }[]; current: string; onStepChange?: (id: string) => void; canVisit?: (step: { id: string }, index: number) => boolean; orientation?: "horizontal" | "vertical"; stepLabel?: (position: number) => ReactNode; labels?: { completed: string; error: string } }>
  SplitLayout: ComponentType<ComponentProps<"div"> & { asideWidth?: string; mainMinWidth?: string; collapsed?: boolean; defaultCollapsed?: boolean; onCollapsedChange?: (collapsed: boolean) => void }>
  SplitLayoutMain: ComponentType<ComponentProps<"div">>
  SplitLayoutAside: ComponentType<ComponentProps<"aside">>
  SplitLayoutTrigger: ComponentType<{ children?: ReactNode; className?: string; "aria-label"?: string }>
  Timeline: ComponentType<ComponentProps<"ol">>
  TimelineItem: ComponentType<ComponentProps<"li"> & { status?: "neutral" | "success" | "warning" | "info" | "error"; icon?: ReactNode }>
  TimelineHeader: ComponentType<ComponentProps<"div">>
  TimelineTitle: ComponentType<ComponentProps<"p">>
  TimelineTime: ComponentType<ComponentProps<"time">>
  TimelineDescription: ComponentType<ComponentProps<"p">>
  TimelineDetails: ComponentType<Omit<ComponentProps<"details">, "summary"> & { summary: ReactNode }>
}

type Render = (ui: DemoComponents) => ReactNode
export type Example = ExampleMeta & { render: Render }
export type CatalogEntry = Omit<ComponentMeta, "examples"> & { preview: Render; examples: Example[] }

// Demo icons mirror the lucide-react shapes shown in the code snippets. The Icon component
// accepts any SVG component, so the showcase stays dependency-free while documenting the lucide usage.
const svgBase: SVGProps<SVGSVGElement> = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }
const BellIcon = (props: SVGProps<SVGSVGElement>) => <svg {...svgBase} {...props}><path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></svg>
const CircleCheckIcon = (props: SVGProps<SVGSVGElement>) => <svg {...svgBase} {...props}><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
const TriangleAlertIcon = (props: SVGProps<SVGSVGElement>) => <svg {...svgBase} {...props}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
const PlusIcon = (props: SVGProps<SVGSVGElement>) => <svg {...svgBase} {...props}><path d="M5 12h14" /><path d="M12 5v14" /></svg>
const GitCommitIcon = (props: SVGProps<SVGSVGElement>) => <svg {...svgBase} {...props}><circle cx="12" cy="12" r="3" /><path d="M3 12h6" /><path d="M15 12h6" /></svg>
const MessageSquareIcon = (props: SVGProps<SVGSVGElement>) => <svg {...svgBase} {...props}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
const TagIcon = (props: SVGProps<SVGSVGElement>) => <svg {...svgBase} {...props}><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" /><circle cx="7.5" cy="7.5" r=".5" fill="currentColor" /></svg>

function EmailExample({ ui }: { ui: DemoComponents }) {
  const { Field, FieldLabel, FieldControl, FieldDescription, FieldError, Form, Button } = ui
  const [submitted, setSubmitted] = useState(false)
  return <Form className="showcase-example-form" onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
    <Field name="email">
      <FieldLabel>Email</FieldLabel>
      <FieldControl type="email" required placeholder="name@company.com" onChange={() => setSubmitted(false)} />
      <FieldDescription>Your work email, no extra messages.</FieldDescription>
      <FieldError match="valueMissing">Enter your email.</FieldError>
      <FieldError match="typeMismatch">Enter a valid email.</FieldError>
    </Field>
    <div className="showcase-form-footer"><Button type="submit">Continue <span aria-hidden="true">↗</span></Button><span role="status">{submitted ? "Valid data. Demo complete." : ""}</span></div>
  </Form>
}

function TextControlExample({ ui, multiline }: { ui: DemoComponents; multiline: boolean }) {
  const { Field, FieldLabel, FieldDescription, FieldError, Form, Button, Input, Textarea } = ui
  const [submitted, setSubmitted] = useState(false)
  const Control = multiline ? Textarea : Input
  return <Form className="showcase-example-form" onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
    <Field name={multiline ? "message" : "name"}>
      <FieldLabel>{multiline ? "Message" : "Name"}</FieldLabel>
      <Control required placeholder={multiline ? "Tell us about your project" : "Your name"} onChange={() => setSubmitted(false)} />
      <FieldDescription>{multiline ? "Include any details you find useful." : "What we should call you."}</FieldDescription>
      <FieldError match="valueMissing">Fill in this field.</FieldError>
    </Field>
    <div className="showcase-form-footer"><Button type="submit">Validate</Button><span role="status">{submitted ? "Valid data. Demo complete." : ""}</span></div>
  </Form>
}

function ButtonLoadingExample({ ui }: { ui: DemoComponents }) {
  const { Button } = ui
  const [loading, setLoading] = useState(false)
  return <div className="showcase-button-row items-center">
    <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1600) }}>Save changes</Button>
    <Button variant="outline" loading>Loading</Button>
  </div>
}

function SearchExample({ ui }: { ui: DemoComponents }) {
  const { SearchInput } = ui
  const [query, setQuery] = useState("Project")
  return <div className="showcase-example-form"><SearchInput value={query} onChange={event => setQuery(event.target.value)} onClear={() => setQuery("")} placeholder="Search projects…" aria-label="Search projects" /></div>
}

const tableProjects = [
  { name: "Redesign 2026", status: "success", label: "On track", budget: "$12,400" },
  { name: "Mobile app", status: "warning", label: "At risk", budget: "$18,250" },
  { name: "Docs migration", status: "neutral", label: "Paused", budget: "$1,000" },
] as const

function TableProjects({ ui, caption }: { ui: DemoComponents; caption?: boolean }) {
  const { Table, TableCaption, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, StatusBadge } = ui
  return <Table className="min-w-[28rem]" containerProps={{ className: "max-w-xl", tabIndex: 0, role: "region", "aria-label": caption ? "Quarterly projects" : "Active projects" }}>
    {caption && <TableCaption>Active projects this quarter.</TableCaption>}
    <TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Status</TableHead><TableHead className="text-end">Budget</TableHead></TableRow></TableHeader>
    <TableBody>{tableProjects.map(project => <TableRow key={project.name}><TableCell className="font-medium">{project.name}</TableCell><TableCell><StatusBadge status={project.status}>{project.label}</StatusBadge></TableCell><TableCell className="text-end tabular-nums">{project.budget}</TableCell></TableRow>)}</TableBody>
    {caption && <TableFooter><TableRow><TableCell colSpan={2}>Total</TableCell><TableCell className="text-end tabular-nums">$31,650</TableCell></TableRow></TableFooter>}
  </Table>
}

function TableSelectionExample({ ui }: { ui: DemoComponents }) {
  const { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Checkbox } = ui
  const rows = tableProjects.map(project => project.name as string)
  const [selected, setSelected] = useState<string[]>(["Mobile app"])
  return <Table containerProps={{ className: "max-w-md" }}>
    <TableHeader><TableRow><TableHead><Checkbox aria-label="Select all" checked={selected.length === rows.length} indeterminate={selected.length > 0 && selected.length < rows.length} onCheckedChange={all => setSelected(all ? rows : [])} /></TableHead><TableHead>Project</TableHead></TableRow></TableHeader>
    <TableBody>{rows.map(name => <TableRow key={name} data-state={selected.includes(name) ? "selected" : undefined}><TableCell><Checkbox aria-label={"Select " + name} checked={selected.includes(name)} onCheckedChange={on => setSelected(on ? [...selected, name] : selected.filter(item => item !== name))} /></TableCell><TableCell>{name}</TableCell></TableRow>)}</TableBody>
  </Table>
}

const faq = [["billing", "How does billing work?", "Plans are billed monthly and you can cancel anytime from settings."], ["team", "Can I invite my team?", "Yes, Pro includes up to 10 members; Team has no limit."], ["export", "Can I export my data?", "Export any project as JSON or CSV from its settings page."]]
const settingsSections = [["profile", "Profile", "Name, photo and public details."], ["notifications", "Notifications", "Email and push preferences."], ["security", "Security", "Password, sessions and two-factor authentication."]]

function AccordionList({ ui, items, multiple, defaultValue, preview }: { ui: DemoComponents; preview?: boolean; items: string[][]; multiple?: boolean; defaultValue?: string[] }) {
  const { Accordion, AccordionItem, AccordionTrigger, AccordionContent } = ui
  return <Accordion multiple={multiple} defaultValue={defaultValue} className="max-w-md">{items.map(([value, title, body]) => <AccordionItem key={value} value={value}><AccordionTrigger>{title}{preview && <span className="sr-only"> (preview)</span>}</AccordionTrigger><AccordionContent>{body}</AccordionContent></AccordionItem>)}</Accordion>
}

function CollapsibleRepos({ ui }: { ui: DemoComponents }) {
  const { Collapsible, CollapsibleTrigger, CollapsibleContent, Button } = ui
  const [open, setOpen] = useState(false)
  const row = "rounded-md border border-border px-3 py-2 font-mono text-sm text-foreground"
  return <Collapsible open={open} onOpenChange={setOpen} className="grid w-full max-w-xs gap-2">
    <p className="text-sm font-medium text-foreground">3 repositories starred</p>
    <div className={row}>@zuno/ui</div>
    <CollapsibleContent><div className="grid gap-2"><div className={row}>@zuno/cli</div><div className={row}>@zuno/tokens</div></div></CollapsibleContent>
    <CollapsibleTrigger render={<Button variant="ghost" size="sm" className="justify-self-start">{open ? "Show less" : "Show all"}</Button>} />
  </Collapsible>
}

function CalendarSingle({ ui, label = "Calendar months" }: { ui: DemoComponents; label?: string }) {
  const { Calendar } = ui
  const [date, setDate] = useState<Date | undefined>(() => new Date())
  return <Calendar labels={{ labelNav: () => label }} mode="single" selected={date} onSelect={setDate} footer={<p className="pt-3 text-xs text-muted-foreground" aria-live="polite">{date ? "Selected: " + date.toLocaleDateString("en-US", { dateStyle: "long" }) : "Pick a day."}</p>} />
}

function CalendarRange({ ui }: { ui: DemoComponents }) {
  const { Calendar } = ui
  const [range, setRange] = useState<DateRange | undefined>()
  return <Calendar labels={{ labelNav: () => "Date range months" }} mode="range" numberOfMonths={2} selected={range} onSelect={setRange} />
}

function CalendarDisabled({ ui }: { ui: DemoComponents }) {
  const { Calendar } = ui
  const [today] = useState(() => new Date())
  const [date, setDate] = useState<Date | undefined>()
  return <Calendar labels={{ labelNav: () => "Available months" }} mode="single" selected={date} onSelect={setDate} disabled={[{ before: today }, { dayOfWeek: [0, 6] }]} startMonth={today} endMonth={new Date(today.getFullYear(), today.getMonth() + 2)} />
}

function CalendarLocale({ ui }: { ui: DemoComponents }) {
  const { Calendar } = ui
  const [date, setDate] = useState<Date | undefined>()
  return <Calendar labels={{ labelNav: () => "Meses" }} mode="single" selected={date} onSelect={setDate} locale={es} captionLayout="dropdown" startMonth={new Date(1950, 0)} endMonth={new Date(2030, 11)} />
}

function DatePickerBasic({ ui }: { ui: DemoComponents }) {
  const { DatePicker, Label } = ui
  const id = useId()
  const [date, setDate] = useState<Date>()
  return <div className="flex w-full max-w-xs flex-col gap-2"><Label htmlFor={id}>Due date</Label><DatePicker id={id} value={date} onValueChange={setDate} /></div>
}

function DatePickerRange({ ui }: { ui: DemoComponents }) {
  const { DateRangePicker, Label } = ui
  const id = useId()
  const [range, setRange] = useState<DateRange>()
  return <div className="flex w-full max-w-xs flex-col gap-2"><Label htmlFor={id}>Stay</Label><DateRangePicker id={id} value={range} onValueChange={setRange} /></div>
}

function DatePickerForm({ ui }: { ui: DemoComponents }) {
  const { DatePicker, Label, Button } = ui
  const id = useId()
  const [today] = useState(() => new Date())
  const [date, setDate] = useState<Date>()
  const [error, setError] = useState(false)
  const [sent, setSent] = useState<string>()
  return <form noValidate className="flex w-full max-w-xs flex-col gap-2" onSubmit={event => { event.preventDefault(); const value = new FormData(event.currentTarget).get("delivery"); setError(!value); setSent(value ? String(value) : undefined) }}>
    <Label htmlFor={id}>Delivery date</Label>
    <DatePicker id={id} name="delivery" value={date} onValueChange={next => { setDate(next); if (next) setError(false) }} aria-invalid={error || undefined} aria-describedby={id + (error ? "-error" : "-help")} calendarProps={{ disabled: [{ before: today }, { dayOfWeek: [0, 6] }] }} />
    {error ? <p id={id + "-error"} className="text-sm text-destructive">Choose a delivery date.</p> : <p id={id + "-help"} className="text-sm text-muted-foreground">Weekdays from today; sent as YYYY-MM-DD.</p>}
    <div className="flex items-center gap-3 pt-1"><Button type="submit">Schedule</Button>{sent && <span className="text-sm text-muted-foreground" role="status">Sent: {sent}</span>}</div>
  </form>
}

function DatePickerLocale({ ui }: { ui: DemoComponents }) {
  const { DatePicker } = ui
  return <div className="w-full max-w-xs"><DatePicker aria-label="Fecha de inicio" placeholder="Elige una fecha" locale={es} formatOptions={{ dateStyle: "full" }} /></div>
}

const radioPlans = [
  { value: "free", label: "Free", description: "Up to 3 projects and community support." },
  { value: "pro", label: "Pro", description: "Unlimited projects, history and priority support." },
  { value: "team", label: "Team", description: "Everything in Pro plus roles and SSO." },
]

function RadioOption({ ui, id, value, label, disabled }: { ui: DemoComponents; id: string; value: string; label: string; disabled?: boolean }) {
  const { RadioGroupItem, Label } = ui
  return <div className="flex items-center gap-2"><RadioGroupItem id={id + value} value={value} disabled={disabled} /><Label htmlFor={id + value}>{label}</Label></div>
}

function RadioBasic({ ui }: { ui: DemoComponents }) {
  const id = useId()
  return <div className="grid gap-3"><p id={id + "label"} className="text-sm font-medium text-foreground">Notify me about</p><ui.RadioGroup aria-labelledby={id + "label"} defaultValue="mentions">{[["all", "All new messages"], ["mentions", "Direct messages and mentions"], ["none", "Nothing"]].map(([value, label]) => <RadioOption key={value} ui={ui} id={id} value={value} label={label} />)}</ui.RadioGroup></div>
}

function RadioDescriptions({ ui }: { ui: DemoComponents }) {
  const { RadioGroup, RadioGroupItem, Label } = ui
  const id = useId()
  return <RadioGroup aria-label="Plan" defaultValue="pro" className="max-w-sm gap-4">{radioPlans.map(plan => <div key={plan.value} className="flex items-start gap-3"><RadioGroupItem id={id + plan.value} value={plan.value} aria-describedby={id + plan.value + "desc"} className="mt-0.5" /><div className="grid gap-1"><Label htmlFor={id + plan.value}>{plan.label}</Label><p id={id + plan.value + "desc"} className="text-sm text-muted-foreground">{plan.description}</p></div></div>)}</RadioGroup>
}

function RadioHorizontal({ ui }: { ui: DemoComponents }) {
  const id = useId()
  return <ui.RadioGroup aria-label="Density" defaultValue="comfortable" className="flex gap-6"><RadioOption ui={ui} id={id} value="comfortable" label="Comfortable" /><RadioOption ui={ui} id={id} value="compact" label="Compact" /></ui.RadioGroup>
}

function RadioStates({ ui }: { ui: DemoComponents }) {
  const id = useId()
  return <ui.RadioGroup aria-label="Shipping" defaultValue="standard"><RadioOption ui={ui} id={id} value="standard" label="Standard" /><RadioOption ui={ui} id={id} value="express" label="Express" /><RadioOption ui={ui} id={id} value="same-day" label="Same day (unavailable)" disabled /></ui.RadioGroup>
}

const strokeIcon = (lines: string) => <svg className="size-4" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d={lines} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
const boldIcon = strokeIcon(controlPaths.bold)
const italicIcon = strokeIcon(controlPaths.italic)
const underlineIcon = strokeIcon(controlPaths.underline)
const minusIcon = strokeIcon(controlPaths.minus)
const alignments = [["left", "Align left", "M2.5 4h11M2.5 8h7M2.5 12h9"], ["center", "Align center", "M2.5 4h11M4.5 8h7M3.5 12h9"], ["right", "Align right", "M2.5 4h11M6.5 8h7M4.5 12h9"]] as const
const starIcon = <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m8 2 1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5L8 2Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" /></svg>

const scrollTags = Array.from({ length: 40 }, (_, index) => `v1.2.0-beta.${40 - index}`)
const scrollCovers = ["Aurora", "Basalt", "Cirrus", "Dune", "Ember", "Fjord", "Glacier"]
const scrollLog = Array.from({ length: 24 }, (_, index) => `[09:${String(index).padStart(2, "0")}:12] INFO  worker-${index % 3} processed batch ${1200 + index} in ${40 + index * 3}ms — queue=default region=eu-west-1 retries=0`).join("\n")

function SliderRow({ ui, label }: { ui: DemoComponents; label: string }) {
  return <div className="flex items-center justify-between"><ui.SliderLabel>{label}</ui.SliderLabel><ui.SliderValue /></div>
}

function ProgressLive({ ui }: { ui: DemoComponents }) {
  const { Progress, ProgressLabel, ProgressValue, Button } = ui
  const [value, setValue] = useState(0)
  const start = () => {
    setValue(0)
    const timer = setInterval(() => setValue(current => { const next = Math.min(100, current + 20); if (next === 100) clearInterval(timer); return next }), 500)
  }
  return <div className="grid w-full max-w-sm gap-3">
    <Progress value={value} getAriaValueText={(_, current) => (current ?? 0) + "% uploaded"}><div className="flex items-center justify-between"><ProgressLabel>report.pdf</ProgressLabel><ProgressValue /></div></Progress>
    <div className="flex items-center gap-3"><Button size="sm" variant="outline" onClick={start} disabled={value > 0 && value < 100}>{value === 100 ? "Upload again" : "Upload"}</Button><p role="status" className="text-sm text-muted-foreground">{value === 100 ? "Upload complete." : ""}</p></div>
  </div>
}

const releaseNotes = Array.from({ length: 14 }, (_, index) => `v1.${14 - index}.0 — Faster search, clearer empty states and fixes for keyboard navigation in menus.`)

function DrawerGoal({ ui }: { ui: DemoComponents }) {
  const { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose, Button } = ui
  return <Drawer><DrawerTrigger render={<Button variant="outline">Set goal</Button>} /><DrawerContent><DrawerHeader><DrawerTitle>Move goal</DrawerTitle><DrawerDescription>Set your daily activity goal.</DrawerDescription></DrawerHeader><p className="py-4 text-center text-5xl font-semibold tabular-nums text-foreground">350<span className="block text-xs font-normal text-muted-foreground">calories / day</span></p><DrawerFooter><DrawerClose render={<Button>Save goal</Button>} /><DrawerClose render={<Button variant="outline">Cancel</Button>} /></DrawerFooter></DrawerContent></Drawer>
}

function SheetForm({ ui }: { ui: DemoComponents }) {
  const { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose, Button, Input, Label } = ui
  const id = useId()
  return <Sheet><SheetTrigger render={<Button variant="outline">Edit profile</Button>} /><SheetContent><SheetHeader><SheetTitle>Edit profile</SheetTitle><SheetDescription>Changes are visible to your team.</SheetDescription></SheetHeader><div className="grid gap-2"><Label htmlFor={id + "name"}>Name</Label><Input id={id + "name"} defaultValue="Ana García" /></div><div className="grid gap-2"><Label htmlFor={id + "role"}>Role</Label><Input id={id + "role"} defaultValue="Product designer" /></div><SheetFooter><SheetClose render={<Button variant="outline">Cancel</Button>} /><SheetClose render={<Button>Save</Button>} /></SheetFooter></SheetContent></Sheet>
}

function Crumbs({ ui, separator, collapsed, label = "Breadcrumb" }: { ui: DemoComponents; label?: string; separator?: ReactNode; collapsed?: boolean }) {
  const { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, breadcrumbLinkClass, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } = ui
  const sep = <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
  if (collapsed) return <Breadcrumb aria-label="Project path"><BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="#" onClick={preventNav}>Home</BreadcrumbLink></BreadcrumbItem>{sep}
    <BreadcrumbItem><DropdownMenu><DropdownMenuTrigger render={<button type="button" className={breadcrumbLinkClass} />}><BreadcrumbEllipsis /></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Workspace</DropdownMenuItem><DropdownMenuItem>Projects</DropdownMenuItem></DropdownMenuContent></DropdownMenu></BreadcrumbItem>{sep}
    <BreadcrumbItem><BreadcrumbPage title="Quarterly roadmap and delivery plan for 2026">Quarterly roadmap and delivery plan for 2026</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList></Breadcrumb>
  return <Breadcrumb aria-label={label}><BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="#" onClick={preventNav}>Home</BreadcrumbLink></BreadcrumbItem>{sep}
    <BreadcrumbItem><BreadcrumbLink href="#" onClick={preventNav}>Components</BreadcrumbLink></BreadcrumbItem>{sep}
    <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList></Breadcrumb>
}

function Pages({ ui, total = 3, initial = 2, label = "Project pages" }: { ui: DemoComponents; label?: string; total?: number; initial?: number }) {
  const { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis, paginationRange } = ui
  const [page, setPage] = useState(initial)
  const go = (p: number): ComponentProps<"a">["onClick"] => event => { event.preventDefault(); setPage(p) }
  return <Pagination aria-label={label}><PaginationContent>
    <PaginationItem><PaginationPrevious href="#" onClick={go(page - 1)} disabled={page === 1} /></PaginationItem>
    {paginationRange(page, total).map((p, i) => <PaginationItem key={i}>{p === "ellipsis" ? <PaginationEllipsis /> : <PaginationLink href="#" onClick={go(p)} isActive={p === page}>{p}</PaginationLink>}</PaginationItem>)}
    <PaginationItem><PaginationNext href="#" onClick={go(page + 1)} disabled={page === total} /></PaginationItem>
  </PaginationContent></Pagination>
}

const moreIcon = <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-4"><circle cx="3.5" cy="8" r="1.25" /><circle cx="8" cy="8" r="1.25" /><circle cx="12.5" cy="8" r="1.25" /></svg>
const chevronDownIcon = <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>

// A landscape drawn inline, so the Aspect Ratio demos show a real <img> cropped by object-cover without shipping assets.
const landscape = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs><linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#f4d9b8"/><stop offset="1" stop-color="#b9c7d6"/></linearGradient></defs><rect width="320" height="200" fill="url(#s)"/><circle cx="230" cy="70" r="22" fill="#fbeee0"/><path d="M0 150 70 80l50 45 60-65 70 70 70-40v110H0z" fill="#6f7f8f"/><path d="M0 170 90 120l60 30 70-40 100 60v30H0z" fill="#3f4a55"/></svg>')

const commandSections: CommandSection[] = [
  { value: "Suggestions", items: [{ value: "calendar", label: "Calendar" }, { value: "search-emoji", label: "Search emoji" }, { value: "calculator", label: "Calculator", disabled: true }] },
  { value: "Settings", items: [{ value: "profile", label: "Profile", shortcut: "⌘P" }, { value: "billing", label: "Billing", shortcut: "⌘B" }, { value: "settings", label: "Settings", shortcut: "⌘S" }] },
]
const commandActions: CommandAction[] = [{ value: "new-file", label: "New file" }, { value: "new-folder", label: "New folder" }, { value: "open-settings", label: "Open settings" }, { value: "toggle-theme", label: "Toggle theme" }, { value: "invite", label: "Invite a teammate" }]

function CommandBasic({ ui }: { ui: DemoComponents }) {
  const { Command, CommandInput, CommandEmpty, CommandList, CommandGroup, CommandGroupLabel, CommandCollection, CommandItem, CommandShortcut } = ui
  const [ran, setRan] = useState("")
  return <div className="w-full max-w-sm space-y-2">
    <Command items={commandSections} className="shadow-sm">
      <CommandInput placeholder="Type a command or search" aria-label="Command" />
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandList>{(group: CommandSection) => <CommandGroup key={group.value} items={group.items}><CommandGroupLabel>{group.value}</CommandGroupLabel><CommandCollection>{(item: CommandAction) => <CommandItem key={item.value} value={item} disabled={item.disabled} onClick={() => setRan(item.label)}>{item.label}{item.shortcut && <CommandShortcut>{item.shortcut}</CommandShortcut>}</CommandItem>}</CommandCollection></CommandGroup>}</CommandList>
    </Command>
    <p role="status" className="text-sm text-muted-foreground">{ran ? `Ran “${ran}”.` : ""}</p>
  </div>
}

function CommandDialogDemo({ ui }: { ui: DemoComponents }) {
  const { Button, Kbd, KbdGroup, CommandDialog, Command, CommandInput, CommandEmpty, CommandList, CommandItem } = ui
  const [open, setOpen] = useState(false)
  const [ran, setRan] = useState("")
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) { event.preventDefault(); setOpen(value => !value) }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])
  return <div className="flex flex-col items-center gap-2">
    <Button variant="outline" onClick={() => setOpen(true)}>Search… <KbdGroup><Kbd label="Command">⌘</Kbd><Kbd>K</Kbd></KbdGroup></Button>
    <CommandDialog open={open} onOpenChange={setOpen}>
      <Command items={commandActions}>
        <CommandInput placeholder="Type a command" aria-label="Command" />
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandList>{(item: CommandAction) => <CommandItem key={item.value} value={item} onClick={() => { setRan(item.label); setOpen(false) }}>{item.label}</CommandItem>}</CommandList>
      </Command>
    </CommandDialog>
    <p role="status" className="text-sm text-muted-foreground">{ran ? `Ran “${ran}”.` : ""}</p>
  </div>
}

function DirectionDemo({ ui }: { ui: DemoComponents }) {
  const { DirectionProvider, Tabs, TabsList, TabsTab, Slider } = ui
  return <div dir="rtl" lang="ar" className="w-full max-w-sm space-y-6">
    <DirectionProvider direction="rtl">
      <Tabs defaultValue="account"><TabsList aria-label="الإعدادات"><TabsTab value="account">الحساب</TabsTab><TabsTab value="security">الأمان</TabsTab><TabsTab value="billing">الفوترة</TabsTab></TabsList></Tabs>
      <Slider defaultValue={30}><SliderRow ui={ui} label="مستوى الصوت" /></Slider>
    </DirectionProvider>
  </div>
}

const searchIcon = <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" /><path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
const copyIcon = <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H3A1.5 1.5 0 0 0 1.5 3v6A1.5 1.5 0 0 0 3 10.5h.5" stroke="currentColor" strokeWidth="1.5" /></svg>

function InputGroupPrefix({ ui }: { ui: DemoComponents }) {
  const { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, Label } = ui
  const id = useId()
  return <div className="grid w-full max-w-sm gap-2"><Label htmlFor={id}>Website</Label><InputGroup>
    <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
    <InputGroupInput id={id} placeholder="acme" aria-describedby={id + "-suffix"} />
    <InputGroupAddon align="inline-end"><InputGroupText id={id + "-suffix"}>.zuno.app</InputGroupText></InputGroupAddon>
  </InputGroup></div>
}

function InputGroupActions({ ui }: { ui: DemoComponents }) {
  const { InputGroup, InputGroupAddon, InputGroupInput, InputGroupButton, Kbd, KbdGroup } = ui
  const [copied, setCopied] = useState(false)
  return <div className="grid w-full max-w-sm gap-4">
    <InputGroup>
      <InputGroupAddon>{searchIcon}</InputGroupAddon>
      <InputGroupInput type="search" placeholder="Search docs" aria-label="Search docs" />
      <InputGroupAddon align="inline-end"><KbdGroup><Kbd label="Command">⌘</Kbd><Kbd>K</Kbd></KbdGroup></InputGroupAddon>
    </InputGroup>
    <InputGroup>
      <InputGroupInput readOnly defaultValue="zk_live_4f9a…c21" aria-label="API key" />
      <InputGroupAddon align="inline-end"><InputGroupButton size="icon" aria-label="Copy API key" onClick={() => setCopied(true)}>{copyIcon}</InputGroupButton></InputGroupAddon>
    </InputGroup>
    <p role="status" className="text-sm text-muted-foreground">{copied ? "API key copied." : ""}</p>
  </div>
}

function InputGroupReply({ ui }: { ui: DemoComponents }) {
  const { InputGroup, InputGroupAddon, InputGroupTextarea, InputGroupText, InputGroupButton, Label } = ui
  const id = useId()
  const [text, setText] = useState("")
  return <div className="grid w-full max-w-md gap-2"><Label htmlFor={id}>Reply</Label><InputGroup>
    <InputGroupTextarea id={id} value={text} onValueChange={setText} maxLength={280} placeholder="Write a reply" aria-describedby={id + "-count"} />
    <InputGroupAddon align="block-end" className="justify-between">
      <InputGroupText id={id + "-count"}>{text.length}/280</InputGroupText>
      <InputGroupButton variant="default" disabled={!text} onClick={() => setText("")}>Send</InputGroupButton>
    </InputGroupAddon>
  </InputGroup></div>
}

function InputGroupInvalid({ ui }: { ui: DemoComponents }) {
  const { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, Label } = ui
  const id = useId()
  return <div className="grid w-full max-w-xs gap-2"><Label htmlFor={id}>Amount</Label><InputGroup>
    <InputGroupAddon><InputGroupText>$</InputGroupText></InputGroupAddon>
    <InputGroupInput id={id} inputMode="decimal" defaultValue="-20" aria-invalid="true" aria-describedby={`${id}-currency ${id}-error`} />
    <InputGroupAddon align="inline-end"><InputGroupText id={id + "-currency"}>USD</InputGroupText></InputGroupAddon>
  </InputGroup><p id={id + "-error"} className="text-sm text-destructive">Enter an amount greater than zero.</p></div>
}

function NativeSelectBasic({ ui }: { ui: DemoComponents }) {
  const { NativeSelect, NativeSelectOption, Label } = ui
  const id = useId()
  return <div className="grid w-full max-w-xs gap-2"><Label htmlFor={id}>Country</Label><NativeSelect id={id} name="country" defaultValue="" required>
    <NativeSelectOption value="" disabled>Select a country</NativeSelectOption>
    {[["ar", "Argentina"], ["co", "Colombia"], ["mx", "Mexico"], ["es", "Spain"]].map(([value, label]) => <NativeSelectOption key={value} value={value}>{label}</NativeSelectOption>)}
  </NativeSelect></div>
}

function NativeSelectGroups({ ui }: { ui: DemoComponents }) {
  const { NativeSelect, NativeSelectOption, NativeSelectOptGroup, Label } = ui
  const id = useId()
  return <div className="grid w-full max-w-xs gap-2"><Label htmlFor={id}>Time zone</Label><NativeSelect id={id} defaultValue="America/Mexico_City">
    <NativeSelectOptGroup label="Americas"><NativeSelectOption value="America/New_York">New York</NativeSelectOption><NativeSelectOption value="America/Mexico_City">Mexico City</NativeSelectOption></NativeSelectOptGroup>
    <NativeSelectOptGroup label="Europe"><NativeSelectOption value="Europe/London">London</NativeSelectOption><NativeSelectOption value="Europe/Madrid">Madrid</NativeSelectOption></NativeSelectOptGroup>
  </NativeSelect></div>
}

function NativeSelectStates({ ui }: { ui: DemoComponents }) {
  const { NativeSelect, NativeSelectOption, Label } = ui
  const id = useId()
  return <div className="grid w-full max-w-xs gap-4">
    <div className="grid gap-2"><Label htmlFor={id + "-plan"}>Plan</Label><NativeSelect id={id + "-plan"} defaultValue="" aria-invalid="true" aria-describedby={id + "-error"}><NativeSelectOption value="" disabled>Choose a plan</NativeSelectOption><NativeSelectOption value="free">Free</NativeSelectOption><NativeSelectOption value="pro">Pro</NativeSelectOption></NativeSelect><p id={id + "-error"} className="text-sm text-destructive">Choose a plan to continue.</p></div>
    <div className="grid gap-2"><Label htmlFor={id + "-region"}>Region</Label><NativeSelect id={id + "-region"} disabled defaultValue="us"><NativeSelectOption value="us">United States</NativeSelectOption></NativeSelect></div>
  </div>
}

const shieldIcon = <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.75 2.75 3.5v4c0 3.1 2.2 5.6 5.25 6.75 3.05-1.15 5.25-3.65 5.25-6.75v-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="m5.75 8 1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
const chevronEndIcon = <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 text-muted-foreground rtl:-scale-x-100"><path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
const itemPeople = [{ name: "Ana Ruiz", email: "ana@acme.dev", initials: "AR" }, { name: "Diego Soto", email: "diego@acme.dev", initials: "DS" }, { name: "Mei Chen", email: "mei@acme.dev", initials: "MC" }]

function ItemPeople({ ui }: { ui: DemoComponents }) {
  const { ItemGroup, ItemSeparator, Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, Avatar, AvatarFallback, Button } = ui
  const [people, setPeople] = useState(itemPeople)
  return <div className="w-full max-w-md">
    {people.length ? <ItemGroup aria-label="Team members">{people.map((person, index) => <Fragment key={person.email}>
      {index > 0 && <ItemSeparator />}
      <Item size="sm" render={<li />}>
        <ItemMedia><Avatar><AvatarFallback>{person.initials}</AvatarFallback></Avatar></ItemMedia>
        <ItemContent><ItemTitle>{person.name}</ItemTitle><ItemDescription>{person.email}</ItemDescription></ItemContent>
        <ItemActions><Button size="sm" variant="ghost" aria-label={`Remove ${person.name}`} onClick={() => setPeople(list => list.filter(p => p !== person))}>Remove</Button></ItemActions>
      </Item>
    </Fragment>)}</ItemGroup> : <Button variant="outline" onClick={() => setPeople(itemPeople)}>Restore members</Button>}
  </div>
}

const sbIcon = (d: string) => <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
const sidebarLinks = [
  { id: "home", label: "Home", icon: sbIcon("M2.5 7 8 2.5 13.5 7v6.5h-4v-4h-3v4h-4z") },
  { id: "inbox", label: "Inbox", icon: sbIcon("M2 9.5 3.5 3h9L14 9.5V13H2zM2 9.5h3.5l1 1.5h3l1-1.5H14"), badge: "12" },
  { id: "projects", label: "Projects", icon: sbIcon("M2 4.5h4l1.5 1.5H14V13H2z") },
  { id: "reports", label: "Reports", icon: sbIcon("M3 13V8m5 5V3m5 10V6") },
]
const settingsIcon = sbIcon("M8 5.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5zM8 1.5v2m0 9v2M1.5 8h2m9 0h2M3.4 3.4l1.4 1.4m6.4 6.4 1.4 1.4m0-9.2-1.4 1.4m-6.4 6.4-1.4 1.4")

function SidebarShell({ ui, collapsible = "offcanvas", defaultOpen = true, shortcut = false, nested = false }: { ui: DemoComponents; collapsible?: "offcanvas" | "icon"; defaultOpen?: boolean; shortcut?: string | false; nested?: boolean }) {
  const { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuBadge, SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton, SidebarInset, SidebarTrigger, SidebarSeparator, Avatar, AvatarFallback } = ui
  const [page, setPage] = useState(nested ? "profile" : "home")
  const go = (id: string): ComponentProps<"a">["onClick"] => event => { event.preventDefault(); setPage(id) }
  const title = [...sidebarLinks, { id: "profile", label: "Profile" }, { id: "billing", label: "Billing" }].find(link => link.id === page)?.label
  return <SidebarProvider defaultOpen={defaultOpen} shortcut={shortcut} className="h-[28rem] min-h-0 w-full max-w-3xl overflow-hidden rounded-xl border border-border">
    <Sidebar aria-label={shortcut ? "Workspace preview" : nested ? "Nested workspace" : collapsible === "icon" ? "Compact workspace" : "Workspace"} collapsible={collapsible} className="h-full">
      <SidebarHeader><div className="flex min-h-9 items-center gap-2 px-2.5 text-sm font-semibold"><span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center rounded bg-foreground text-[10px] text-background">A</span><span className="truncate group-data-[collapsible=icon]/sidebar:sr-only">Acme Inc.</span></div></SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>{sidebarLinks.map(link => <SidebarMenuItem key={link.id}><SidebarMenuButton tooltip={link.label} isActive={page === link.id} render={<a href="#" onClick={go(link.id)} />}>{link.icon}<span>{link.label}</span>{link.badge && <SidebarMenuBadge>{link.badge}</SidebarMenuBadge>}</SidebarMenuButton></SidebarMenuItem>)}</SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarMenu><SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings" isActive={!nested && page === "settings"} render={<a href="#" onClick={go(nested ? "profile" : "settings")} />}>{settingsIcon}<span>Settings</span></SidebarMenuButton>
            {nested && <SidebarMenuSub>{[["profile", "Profile"], ["billing", "Billing"]].map(([id, label]) => <SidebarMenuSubItem key={id}><SidebarMenuSubButton isActive={page === id} render={<a href="#" onClick={go(id)} />}><span>{label}</span></SidebarMenuSubButton></SidebarMenuSubItem>)}</SidebarMenuSub>}
          </SidebarMenuItem></SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter><div className="flex items-center gap-2 px-1"><Avatar size="sm"><AvatarFallback>AR</AvatarFallback></Avatar><span className="truncate text-sm group-data-[collapsible=icon]/sidebar:sr-only">Ana Ruiz</span></div></SidebarFooter>
    </Sidebar>
    <SidebarInset render={<div />}>
      <header className="flex items-center gap-2 border-b border-border p-2"><SidebarTrigger /><h3 className="text-sm font-medium text-foreground">{title ?? "Settings"}</h3></header>
      <div className="grid flex-1 content-start gap-3 p-4">{[0, 1, 2].map(i => <div key={i} className="h-16 rounded-lg bg-muted" />)}</div>
    </SidebarInset>
  </SidebarProvider>
}

// The docs page already has an h1 and h2s, so the article demo keeps the recipes but starts at h3.
function TypographyArticle({ ui }: { ui: DemoComponents }) {
  const { TypographyLead, TypographyP, TypographyInlineCode, TypographyBlockquote, TypographyList, typography } = ui
  return <article className="flex w-full max-w-xl flex-col gap-4">
    <h3 className={typography.h1}>Shipping a design system</h3>
    <TypographyLead>Notes from moving three products onto one set of components.</TypographyLead>
    <h4 className={typography.h2}>Start with tokens</h4>
    <TypographyP>Every surface reads <TypographyInlineCode>bg-background</TypographyInlineCode>, so dark mode came for free.</TypographyP>
    <TypographyBlockquote>Consistency is a feature your users never ask for and always notice.</TypographyBlockquote>
    <TypographyList><li>Tokens before components</li><li>Compositions before variants</li><li>Docs before release</li></TypographyList>
  </article>
}

function OtpBasic({ ui }: { ui: DemoComponents }) {
  const { InputOTP, Label } = ui
  const id = useId()
  const [done, setDone] = useState(false)
  return <div className="grid gap-2"><Label htmlFor={id}>Verification code</Label><InputOTP id={id} length={6} groups={[3, 3]} onValueChange={value => setDone(value.length === 6)} /><p role="status" className="min-h-5 text-sm text-muted-foreground">{done ? "Code complete." : ""}</p></div>
}

function OtpError({ ui }: { ui: DemoComponents }) {
  const { InputOTP, Label, Button } = ui
  const id = useId()
  const [code, setCode] = useState("")
  const [error, setError] = useState(false)
  const [resent, setResent] = useState(false)
  return <div className="grid gap-2">
    <Label htmlFor={id}>Enter the code we sent you</Label>
    <InputOTP id={id} length={6} value={code} onValueChange={value => { setCode(value); setError(false) }} onValueComplete={value => setError(value !== "123456")} invalid={error} describedBy={id + "help"} />
    <p id={id + "help"} className={error ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>{error ? "That code is not valid. Check it or request a new one." : resent ? "We sent a new code." : "Check your inbox for a 6-digit code."}</p>
    <Button variant="link" className="justify-self-start px-0" onClick={() => { setCode(""); setError(false); setResent(true) }}>Resend code</Button>
  </div>
}

const navProducts = [["Analytics", "Dashboards and reports for every team."], ["Automations", "Workflows triggered by your data."], ["Integrations", "Connect the tools you already use."], ["Security", "SSO, roles and audit logs."]]
const navResources = ["Documentation", "Changelog", "Community"]
const preventNav: ComponentProps<"a">["onClick"] = event => event.preventDefault()

function NavMenuBasic({ ui, label = "Products" }: { ui: DemoComponents; label?: string }) {
  const { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, navigationMenuTriggerClass } = ui
  return <NavigationMenu aria-label={label}><NavigationMenuList>
    <NavigationMenuItem><NavigationMenuTrigger>Products</NavigationMenuTrigger><NavigationMenuContent><ul className="grid gap-1 sm:grid-cols-2">{navProducts.map(([title, description]) => <li key={title}><NavigationMenuLink href="#" onClick={preventNav}><span className="font-medium">{title}</span><span className="block text-muted-foreground">{description}</span></NavigationMenuLink></li>)}</ul></NavigationMenuContent></NavigationMenuItem>
    <NavigationMenuItem><NavigationMenuTrigger>Resources</NavigationMenuTrigger><NavigationMenuContent className="w-64"><ul className="grid gap-1">{navResources.map(title => <li key={title}><NavigationMenuLink href="#" onClick={preventNav}>{title}</NavigationMenuLink></li>)}</ul></NavigationMenuContent></NavigationMenuItem>
    <NavigationMenuItem><NavigationMenuLink href="#" onClick={preventNav} className={navigationMenuTriggerClass}>Pricing</NavigationMenuLink></NavigationMenuItem>
  </NavigationMenuList></NavigationMenu>
}

const comboboxFrameworks = ["Next.js", "Remix", "Astro", "Vite", "Nuxt", "SvelteKit", "Gatsby"]
const comboboxZones: ComboboxZone[] = [{ value: "Americas", items: ["New York", "Mexico City", "São Paulo"] }, { value: "Europe", items: ["London", "Madrid", "Berlin"] }]
const comboboxSkills = ["React", "TypeScript", "Node.js", "GraphQL", "Tailwind CSS", "Testing"]

function ComboboxBasic({ ui }: { ui: DemoComponents }) {
  const { Combobox, ComboboxInput, ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxItem, Label } = ui
  const id = useId()
  return <div className="flex min-w-0 w-full max-w-xs flex-col gap-2">
    <Label htmlFor={id}>Framework</Label>
    <Combobox items={comboboxFrameworks}><ComboboxInput id={id} placeholder="Search a framework" showClear /><ComboboxContent><ComboboxEmpty>No framework found.</ComboboxEmpty><ComboboxList>{(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList></ComboboxContent></Combobox>
  </div>
}

// Toast needs a provider ancestor and a hook; each demo is self-contained with its own provider + viewport.
function ToastExample({ ui, label = "Notifications" }: { ui: DemoComponents; label?: string }) {
  const { ToastProvider, Toaster } = ui
  return <ToastProvider><ToastTriggers ui={ui} /><Toaster aria-label={label} /></ToastProvider>
}
function ToastTriggers({ ui }: { ui: DemoComponents }) {
  const { Button, useToast } = ui
  const toast = useToast()
  return <div className="showcase-button-row">
    <Button onClick={() => toast.add({ title: "Changes saved", description: "Your settings were updated.", type: "success" })}>Save</Button>
    <Button variant="outline" onClick={() => toast.add({ title: "Storage almost full", description: "You're at 90% of your storage.", type: "warning" })}>Warn</Button>
    <Button variant="outline" onClick={() => toast.add({ title: "New version available", description: "Reload to update.", type: "info" })}>Inform</Button>
    <Button variant="outline" onClick={() => toast.add({ title: "Could not publish", description: "Check your connection and try again.", type: "error" })}>Publish</Button>
  </div>
}

const box = "rounded-lg border border-border bg-card px-4 py-3 text-sm text-card-foreground"

const billingPairs = [["Plan", "Pro, billed yearly"], ["Seats", "12 of 15 used"], ["Next invoice", "October 1, 2026 · $240.00"], ["Billing email", "finance@acme.dev"]]

function DescriptionListStacked({ ui }: { ui: DemoComponents }) {
  const { Card, CardHeader, CardTitle, CardContent, DescriptionList, DescriptionListItem, DescriptionListTerm, DescriptionListDetails } = ui
  return <Card className="w-full max-w-sm"><CardHeader><CardTitle>Subscription</CardTitle></CardHeader><CardContent>
    <DescriptionList>{billingPairs.map(([term, value]) => <DescriptionListItem key={term}><DescriptionListTerm>{term}</DescriptionListTerm><DescriptionListDetails>{value}</DescriptionListDetails></DescriptionListItem>)}</DescriptionList>
  </CardContent></Card>
}

function DescriptionListInline({ ui }: { ui: DemoComponents }) {
  const { DescriptionList, DescriptionListItem, DescriptionListTerm, DescriptionListDetails, StatusBadge, CopyButton } = ui
  return <DescriptionList layout="inline" divided className="w-full max-w-xl">
    <DescriptionListItem><DescriptionListTerm>Project</DescriptionListTerm><DescriptionListDetails>Marketing site</DescriptionListDetails></DescriptionListItem>
    <DescriptionListItem><DescriptionListTerm>Status</DescriptionListTerm><DescriptionListDetails><StatusBadge status="success">Active</StatusBadge></DescriptionListDetails></DescriptionListItem>
    <DescriptionListItem><DescriptionListTerm>API key</DescriptionListTerm><DescriptionListDetails className="flex items-center gap-2"><code className="text-xs">zk_live_…4f2a</code><CopyButton value="zk_live_demo_4f2a" label="Copy API key" /></DescriptionListDetails></DescriptionListItem>
    <DescriptionListItem><DescriptionListTerm>Domains</DescriptionListTerm><DescriptionListDetails>acme.dev</DescriptionListDetails><DescriptionListDetails>www.acme.dev</DescriptionListDetails></DescriptionListItem>
  </DescriptionList>
}

function SectionHeaderBasic({ ui }: { ui: DemoComponents }) {
  const { SectionHeader, SectionHeaderContent, SectionHeaderTitle, SectionHeaderDescription, SectionHeaderActions, Button } = ui
  return <SectionHeader className="w-full"><SectionHeaderContent><SectionHeaderTitle>Members</SectionHeaderTitle><SectionHeaderDescription>People with access to this workspace.</SectionHeaderDescription></SectionHeaderContent><SectionHeaderActions><Button size="sm" variant="outline">Invite member</Button></SectionHeaderActions></SectionHeader>
}

function SectionHeaderWithMeta({ ui }: { ui: DemoComponents }) {
  const { SectionHeader, SectionHeaderContent, SectionHeaderTitle, SectionHeaderMeta, SectionHeaderActions, StatusBadge, Button } = ui
  return <SectionHeader className="w-full"><SectionHeaderContent><SectionHeaderTitle>Deployments</SectionHeaderTitle><SectionHeaderMeta><StatusBadge status="success">Healthy</StatusBadge><span>24 this week</span><span>Last one 12 min ago</span></SectionHeaderMeta></SectionHeaderContent><SectionHeaderActions><Button size="sm" variant="ghost">View all</Button><Button size="sm">Deploy</Button></SectionHeaderActions></SectionHeader>
}

function SectionHeaderNested({ ui }: { ui: DemoComponents }) {
  const { Card, CardContent, SectionHeader, SectionHeaderContent, SectionHeaderTitle, SectionHeaderDescription, SectionHeaderActions, Button } = ui
  return <Card className="w-full max-w-md"><CardContent className="pt-6"><SectionHeader><SectionHeaderContent><SectionHeaderTitle level={3} className="text-base">API keys</SectionHeaderTitle><SectionHeaderDescription>Keys are shown once when you create them.</SectionHeaderDescription></SectionHeaderContent><SectionHeaderActions><Button size="sm" variant="outline">Create key</Button></SectionHeaderActions></SectionHeader></CardContent></Card>
}

const statMetrics = [
  { label: "Monthly revenue", value: "$48,210", change: "+12.4%", direction: "up", period: "vs. August" },
  { label: "Active users", value: "2,318", change: "0%", direction: "flat", period: "vs. August" },
  { label: "p95 latency", value: "182 ms", change: "−38 ms", direction: "down", sentiment: "positive", period: "vs. last week" },
] as const

function StatCardGrid({ ui }: { ui: DemoComponents }) {
  const { ResponsiveGrid, StatCard, StatCardLabel, StatCardValue, StatCardFooter, StatCardTrend } = ui
  return <ResponsiveGrid min="12rem" gap="4" className="w-full">{statMetrics.map(metric => <StatCard key={metric.label}>
    <StatCardLabel>{metric.label}</StatCardLabel>
    <StatCardValue>{metric.value}</StatCardValue>
    <StatCardFooter><StatCardTrend direction={metric.direction} sentiment={"sentiment" in metric ? metric.sentiment : undefined}>{metric.change}</StatCardTrend><span>{metric.period}</span></StatCardFooter>
  </StatCard>)}</ResponsiveGrid>
}

function StatCardWithHeader({ ui }: { ui: DemoComponents }) {
  const { StatCard, StatCardHeader, StatCardLabel, StatCardValue, StatCardFooter, StatCardTrend } = ui
  return <StatCard className="w-full max-w-60">
    <StatCardHeader><StatCardLabel>Open incidents</StatCardLabel><svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4"><path d="M8 2 1.5 13.5h13z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8 6.5v3M8 11.5v.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></StatCardHeader>
    <StatCardValue>3</StatCardValue>
    <StatCardFooter><StatCardTrend direction="up" sentiment="negative">+2</StatCardTrend><span>since yesterday</span></StatCardFooter>
  </StatCard>
}

function SaveIndicatorEditor({ ui }: { ui: DemoComponents }) {
  const { SaveIndicator, Textarea, Label, Button, Checkbox } = ui
  const id = useId()
  const [text, setText] = useState("Ship the pricing page on Friday.")
  const [status, setStatus] = useState<"idle" | "dirty" | "saving" | "saved" | "error">("idle")
  const [failNext, setFailNext] = useState(false)
  function save(fail = failNext) {
    setStatus("saving")
    // Simulated request; in an app, await the real call.
    setTimeout(() => setStatus(fail ? "error" : "saved"), 900)
  }
  return <div className="flex w-full max-w-md flex-col gap-3">
    <Label htmlFor={id}>Note</Label>
    <Textarea id={id} value={text} onChange={event => { setText(event.target.value); setStatus("dirty") }} />
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3"><SaveIndicator status={status} />{status === "error" && <Button size="sm" variant="outline" onClick={() => { setFailNext(false); save(false) }}>Retry</Button>}</div>
      <div className="flex items-center gap-2">
        <Checkbox id={id + "-fail"} checked={failNext} onCheckedChange={setFailNext} /><Label htmlFor={id + "-fail"} className="text-muted-foreground">Fail next save</Label>
        <Button size="sm" onClick={() => save()} disabled={status !== "dirty"}>Save</Button>
      </div>
    </div>
  </div>
}

const simulateRequest = (fail = false) => new Promise<void>((resolve, reject) => setTimeout(() => fail ? reject(new Error("offline")) : resolve(), 1200))

function ConfirmDestructive({ ui }: { ui: DemoComponents }) {
  const { ConfirmAction, Button } = ui
  const [deleted, setDeleted] = useState(false)
  return deleted
    ? <Button variant="outline" onClick={() => setDeleted(false)}>Restore demo project</Button>
    : <ConfirmAction trigger={<Button variant="destructive">Delete project</Button>} title="Delete Marketing site?" description="Its 24 deployments and 2 domains are removed. This can't be undone." confirmLabel="Delete project" destructive onConfirm={() => simulateRequest().then(() => setDeleted(true))} />
}

function ConfirmWithError({ ui }: { ui: DemoComponents }) {
  const { ConfirmAction, Button } = ui
  const attempts = useRef(0)
  return <ConfirmAction trigger={<Button variant="outline">Revoke key</Button>} title="Revoke API key zk_live_…4f2a?" description="Apps using it stop working right away. The first attempt in this demo fails." confirmLabel="Revoke key" destructive onOpenChange={open => { if (open) attempts.current = 0 }} onConfirm={() => simulateRequest(attempts.current++ === 0)} errorMessage="You're offline. Check your connection and try again." />
}

function ConfirmFromMenu({ ui }: { ui: DemoComponents }) {
  const { ConfirmAction, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, Button } = ui
  const [confirming, setConfirming] = useState(false)
  return <div className="flex items-center gap-3">
    <span className="text-sm">Ana Ruiz</span>
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="Actions for Ana Ruiz" />}><svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="currentColor"><circle cx="3.5" cy="8" r="1.25" /><circle cx="8" cy="8" r="1.25" /><circle cx="12.5" cy="8" r="1.25" /></svg></DropdownMenuTrigger>
      <DropdownMenuContent><DropdownMenuItem>Change role</DropdownMenuItem><DropdownMenuItem onClick={() => setConfirming(true)}>Remove from team</DropdownMenuItem></DropdownMenuContent>
    </DropdownMenu>
    <ConfirmAction open={confirming} onOpenChange={setConfirming} title="Remove Ana Ruiz?" description="She loses access to all projects in this team." confirmLabel="Remove" destructive onConfirm={() => simulateRequest()} />
  </div>
}

function ConnectionSocketDemo({ ui }: { ui: DemoComponents }) {
  const { ConnectionStatus, Button } = ui
  const [status, setStatus] = useState<"connected" | "connecting" | "degraded" | "disconnected">("connected")
  const [retryIn, setRetryIn] = useState(0)
  // Simulated socket: after a drop it counts down, reconnects, then comes back live.
  useEffect(() => {
    if (status === "disconnected") {
      if (retryIn === 0) {
        setStatus("connecting")
        return
      }
      const tick = setTimeout(() => setRetryIn(seconds => seconds - 1), 1000)
      return () => clearTimeout(tick)
    }
    if (status === "connecting") {
      const done = setTimeout(() => setStatus("connected"), 1500)
      return () => clearTimeout(done)
    }
  }, [status, retryIn])
  return <div className="flex flex-col items-start gap-3">
    <ConnectionStatus status={status}>{status === "disconnected" ? "Disconnected · will retry" : status === "connecting" ? "Reconnecting…" : status === "connected" ? "Live" : undefined}</ConnectionStatus>
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="outline" onClick={() => { setRetryIn(3); setStatus("disconnected") }} disabled={status !== "connected" && status !== "degraded"}>Drop connection</Button>
      <Button size="sm" variant="outline" onClick={() => setStatus(status === "degraded" ? "connected" : "degraded")} disabled={status !== "connected" && status !== "degraded"}>{status === "degraded" ? "Recover" : "Slow down"}</Button>
    </div>
  </div>
}

const toolbarProjects = [
  { name: "Marketing site", owner: "Ana Ruiz", status: "active" },
  { name: "Billing API", owner: "Luis Gómez", status: "active" },
  { name: "Mobile app", owner: "Sara Kim", status: "paused" },
  { name: "Data pipeline", owner: "Ana Ruiz", status: "active" },
  { name: "Design system", owner: "Omar Haddad", status: "paused" },
]

function DataToolbarTableDemo({ ui, label = "Projects" }: { ui: DemoComponents; label?: string }) {
  const { DataToolbar, DataToolbarFilters, DataToolbarActions, DataToolbarDensity, DataToolbarCount, SearchInput, NativeSelect, NativeSelectOption, Button, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, StatusBadge } = ui
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable")
  const rows = toolbarProjects.filter(project => project.name.toLowerCase().includes(query.toLowerCase()) && (status === "all" || project.status === status))
  return <div className="flex w-full flex-col gap-3">
    <DataToolbar aria-label="Projects">
      <DataToolbarFilters>
        <div className="w-full max-w-56"><SearchInput aria-label="Search projects" placeholder="Search projects…" value={query} onChange={event => setQuery(event.target.value)} onClear={() => setQuery("")} /></div>
        <div className="w-36"><NativeSelect aria-label="Status" value={status} onChange={event => setStatus(event.target.value)}><NativeSelectOption value="all">All statuses</NativeSelectOption><NativeSelectOption value="active">Active</NativeSelectOption><NativeSelectOption value="paused">Paused</NativeSelectOption></NativeSelect></div>
      </DataToolbarFilters>
      <DataToolbarActions>
        <DataToolbarDensity value={density} onValueChange={setDensity} />
        <Button variant="outline" size="sm">Export</Button>
      </DataToolbarActions>
    </DataToolbar>
    <DataToolbarCount>{rows.length} of {toolbarProjects.length} projects</DataToolbarCount>
    <Table density={density} containerProps={{ tabIndex: 0, role: "region", "aria-label": label }}>
      <TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Owner</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
      <TableBody>{rows.map(project => <TableRow key={project.name}><TableCell className="font-medium">{project.name}</TableCell><TableCell>{project.owner}</TableCell><TableCell><StatusBadge status={project.status === "active" ? "success" : "neutral"}>{project.status === "active" ? "Active" : "Paused"}</StatusBadge></TableCell></TableRow>)}
        {!rows.length && <TableRow><TableCell colSpan={3} className="text-center text-muted-foreground">No projects match these filters.</TableCell></TableRow>}
      </TableBody>
    </Table>
  </div>
}

const initialFilters = [{ id: "status", label: "Status: Active" }, { id: "owner", label: "Owner: Ana Ruiz" }, { id: "updated", label: "Updated: last 7 days" }]

function DataToolbarFiltersDemo({ ui }: { ui: DemoComponents }) {
  const { DataToolbarFilterList, DataToolbarFilter, Button } = ui
  const [filters, setFilters] = useState(initialFilters)
  if (!filters.length) return <div className="flex items-center gap-3 text-sm text-muted-foreground">No filters applied.<Button variant="outline" size="sm" onClick={() => setFilters(initialFilters)}>Restore filters</Button></div>
  return <DataToolbarFilterList aria-label="Active filters">
    {filters.map(filter => <DataToolbarFilter key={filter.id} onRemove={() => setFilters(current => current.filter(item => item.id !== filter.id))} removeLabel={`Remove ${filter.label}`}>{filter.label}</DataToolbarFilter>)}
    <li><Button variant="ghost" size="sm" onClick={() => setFilters([])}>Clear all</Button></li>
  </DataToolbarFilterList>
}

const invoices = [
  { id: "INV-1042", customer: "Northwind", amount: "$1,250.00" },
  { id: "INV-1043", customer: "Globex", amount: "$860.00" },
  { id: "INV-1044", customer: "Initech", amount: "$2,400.00" },
  { id: "INV-1045", customer: "Umbrella", amount: "$310.00" },
]

function BulkActionsTableDemo({ ui, label = "Invoices" }: { ui: DemoComponents; label?: string }) {
  const { BulkActionsBar, Button, Checkbox, Table, TableHeader, TableBody, TableRow, TableHead, TableCell } = ui
  const [rows, setRows] = useState(invoices)
  const [selected, setSelected] = useState<string[]>([])
  const selectAllId = useId()
  const all = rows.length > 0 && selected.length === rows.length
  function clear() {
    setSelected([])
    document.getElementById(selectAllId)?.focus()
  }
  return <div className="flex w-full flex-col gap-3">
    <div className="grid min-h-[3.25rem] content-center">
      <BulkActionsBar count={selected.length} onClear={clear}>
        <Button variant="outline" size="sm" onClick={() => { setRows(current => current.filter(row => !selected.includes(row.id))); clear() }}>Archive</Button>
        <Button variant="outline" size="sm">Download PDF</Button>
      </BulkActionsBar>
      {selected.length === 0 && <div className="flex items-center justify-between gap-3 px-3 text-sm text-muted-foreground">{rows.length} invoices<Button variant="outline" size="sm">Export all</Button></div>}
    </div>
    <Table containerProps={{ tabIndex: 0, role: "region", "aria-label": label }}>
      <TableHeader><TableRow><TableHead><Checkbox id={selectAllId} aria-label="Select all invoices" checked={all} indeterminate={selected.length > 0 && !all} onCheckedChange={checked => setSelected(checked ? rows.map(row => row.id) : [])} /></TableHead><TableHead>Invoice</TableHead><TableHead>Customer</TableHead><TableHead className="text-end">Amount</TableHead></TableRow></TableHeader>
      <TableBody>{rows.map(row => <TableRow key={row.id} data-state={selected.includes(row.id) ? "selected" : undefined}><TableCell><Checkbox aria-label={`Select ${row.id}`} checked={selected.includes(row.id)} onCheckedChange={checked => setSelected(current => checked ? [...current, row.id] : current.filter(id => id !== row.id))} /></TableCell><TableCell className="font-medium">{row.id}</TableCell><TableCell>{row.customer}</TableCell><TableCell className="text-end tabular-nums">{row.amount}</TableCell></TableRow>)}
        {!rows.length && <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground">All invoices archived. <Button variant="link" size="sm" onClick={() => setRows(invoices)}>Restore</Button></TableCell></TableRow>}
      </TableBody>
    </Table>
  </div>
}

function BulkActionsLabelDemo({ ui }: { ui: DemoComponents }) {
  const { BulkActionsBar, Button } = ui
  const [count, setCount] = useState(3)
  return <div className="flex w-full flex-col items-start gap-3">
    <BulkActionsBar className="w-full" count={count} label={value => `${value} of 12 files selected`} onClear={() => setCount(0)}>
      <Button variant="outline" size="sm">Download</Button>
      <Button variant="destructive" size="sm">Delete</Button>
    </BulkActionsBar>
    {count === 0 && <Button variant="outline" size="sm" onClick={() => setCount(3)}>Select 3 files</Button>}
  </div>
}

const planColumns = [
  { key: "free", label: "Free", description: "$0" },
  { key: "pro", label: "Pro", description: "$20 per seat · Recommended" },
  { key: "enterprise", label: "Enterprise", description: "Custom pricing" },
]
const planGroups = [
  { label: "Usage", rows: [{ label: "Projects", values: { free: "3", pro: "Unlimited", enterprise: "Unlimited" } }, { label: "Seats", values: { free: "1", pro: "Up to 50", enterprise: "Unlimited" } }] },
  { label: "Security", rows: [{ label: "SSO", description: "SAML and OIDC", values: { free: false, pro: false, enterprise: true } }, { label: "Audit log", values: { free: false, pro: true, enterprise: true } }] },
]

function TimelineActivity({ ui }: { ui: DemoComponents }) {
  const { Timeline, TimelineItem, TimelineHeader, TimelineTitle, TimelineTime, TimelineDescription, TimelineDetails } = ui
  return <Timeline className="w-full max-w-md">
    <TimelineItem status="error"><TimelineHeader><TimelineTitle>Deploy failed</TimelineTitle><TimelineTime dateTime="2026-10-03T14:32">14:32</TimelineTime></TimelineHeader><TimelineDescription>Build #483 by Ana Ruiz stopped at the test step.</TimelineDescription><TimelineDetails summary="Show log"><pre className="overflow-x-auto font-mono text-xs">FAIL  checkout.test.ts › applies the discount{"\n"}Expected 90, received 100</pre></TimelineDetails></TimelineItem>
    <TimelineItem status="success"><TimelineHeader><TimelineTitle>Deploy succeeded</TimelineTitle><TimelineTime dateTime="2026-10-03T11:05">11:05</TimelineTime></TimelineHeader><TimelineDescription>Luis Gómez promoted build #482 to production.</TimelineDescription></TimelineItem>
    <TimelineItem status="info"><TimelineHeader><TimelineTitle>Review requested</TimelineTitle><TimelineTime dateTime="2026-10-03T09:40">9:40</TimelineTime></TimelineHeader><TimelineDescription>Sara Kim asked Omar Haddad to review the pricing change.</TimelineDescription></TimelineItem>
    <TimelineItem><TimelineHeader><TimelineTitle>Project created</TimelineTitle><TimelineTime dateTime="2026-10-01T16:20">Oct 1</TimelineTime></TimelineHeader></TimelineItem>
  </Timeline>
}

const demoUser = { name: "Ana Ruiz", email: "ana@acme.com" }

function UserMenuSidebarDemo({ ui }: { ui: DemoComponents }) {
  const { UserMenu, UserMenuTrigger, UserMenuContent, UserMenuHeader, UserMenuGroup, UserMenuItem, UserMenuSeparator } = ui
  const [chosen, setChosen] = useState("")
  return <div className="flex w-full max-w-60 flex-col gap-2">
    <UserMenu>
      <UserMenuTrigger user={demoUser} className="w-full" />
      <UserMenuContent side="top">
        <UserMenuHeader user={demoUser} />
        <UserMenuSeparator />
        <UserMenuGroup>
          {["Profile", "Billing", "Settings"].map(item => <UserMenuItem key={item} onClick={() => setChosen(item)}>{item}</UserMenuItem>)}
        </UserMenuGroup>
        <UserMenuSeparator />
        <UserMenuItem onClick={() => setChosen("Sign out")}>Sign out</UserMenuItem>
      </UserMenuContent>
    </UserMenu>
    <p role="status" className="text-xs text-muted-foreground">{chosen ? `Chose “${chosen}”.` : ""}</p>
  </div>
}

function UserMenuCompactDemo({ ui }: { ui: DemoComponents }) {
  const { UserMenu, UserMenuTrigger, UserMenuContent, UserMenuHeader, UserMenuItem, UserMenuSeparator } = ui
  const user = { name: "Luis Gómez", email: "luis@acme.com" }
  return <div className="flex w-full max-w-sm items-center justify-between rounded-lg border border-border px-3 py-2 text-sm font-medium">
    Acme dashboard
    <UserMenu>
      <UserMenuTrigger user={user} compact />
      <UserMenuContent align="end">
        <UserMenuHeader user={user} />
        <UserMenuSeparator />
        <UserMenuItem>Keyboard shortcuts</UserMenuItem>
        <UserMenuItem>Sign out</UserMenuItem>
      </UserMenuContent>
    </UserMenu>
  </div>
}

const demoWorkspaces = [
  { id: "acme", name: "Acme Inc.", description: "Pro · 12 members" },
  { id: "globex", name: "Globex", description: "Free · 3 members" },
  { id: "initech", name: "Initech", description: "Enterprise" },
  { id: "umbrella", name: "Umbrella", description: "Pro · 40 members" },
]

function WorkspaceSwitcherDemo({ ui }: { ui: DemoComponents }) {
  const { WorkspaceSwitcher, Button } = ui
  const [current, setCurrent] = useState("acme")
  const failed = useRef(false)
  return <div className="w-full max-w-60">
    <WorkspaceSwitcher
      className="w-full"
      workspaces={demoWorkspaces}
      value={current}
      onSwitch={async workspace => {
        const fail = workspace.id === "globex" && !failed.current
        if (fail) failed.current = true
        await simulateRequest(fail)
        setCurrent(workspace.id)
      }}
      footer={<Button variant="ghost" size="sm" className="w-full justify-start">Create workspace</Button>}
    />
  </div>
}

function CommandPaletteDemo({ ui, hotkey }: { ui: DemoComponents; hotkey?: false }) {
  const { CommandPalette, Button, Kbd, KbdGroup } = ui
  const [open, setOpen] = useState(false)
  const [ran, setRan] = useState("")
  const commands = [
    { id: "new-project", label: "New project", group: "Create", shortcut: "N" },
    { id: "invite", label: "Invite teammate", group: "Create" },
    { id: "dashboard", label: "Go to dashboard", group: "Navigate" },
    { id: "settings", label: "Open settings", group: "Navigate", keywords: ["preferences", "account"] },
    { id: "billing", label: "Billing", group: "Navigate", disabled: true },
  ].map(command => ({ ...command, onSelect: () => setRan(command.label) }))
  return <div className="flex flex-col items-center gap-2">
    <Button variant="outline" onClick={() => setOpen(true)}>Search… <KbdGroup><Kbd label="Command">⌘</Kbd><Kbd>K</Kbd></KbdGroup></Button>
    <CommandPalette open={open} onOpenChange={setOpen} commands={commands} hotkey={hotkey} />
    <p role="status" className="text-sm text-muted-foreground">{ran ? `Ran “${ran}”.` : ""}</p>
  </div>
}

function PageNavigationDemo({ ui, label = "Article sections" }: { ui: DemoComponents; label?: string }) {
  const { PageNavigation } = ui
  const prefix = useId().replace(/:/g, "")
  const sections = [
    { id: `${prefix}-overview`, label: "Overview", text: "Deploy any branch to a preview URL, then promote it to production when it is ready." },
    { id: `${prefix}-setup`, label: "Setup", text: "Connect the repository and choose the framework preset; the build command is filled in for you." },
    { id: `${prefix}-environment`, label: "Environment", level: 3 as const, text: "Add the variables each environment needs. Production values are never exposed to previews." },
    { id: `${prefix}-deploy`, label: "Deploy", text: "Push to the branch. The first build runs automatically and later pushes create new previews." },
  ]
  return <div className="grid w-full grid-cols-[minmax(0,1fr)_10rem] gap-6">
    <article className="flex flex-col gap-10 text-sm">
      {sections.map(section => <section key={section.id} className="min-h-40"><h3 id={section.id} className="mb-2 scroll-mt-24 font-medium">{section.label}</h3><p className="text-muted-foreground">{section.text}</p></section>)}
    </article>
    <PageNavigation aria-label={label} className="sticky top-24 self-start" items={sections.map(({ id, label, level }) => ({ id, label, level }))} />
  </div>
}

const checkoutSteps = [
  { id: "cart", label: "Cart", description: "3 items" },
  { id: "shipping", label: "Shipping" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
]

function StepperFlowDemo({ ui, label = "Checkout progress" }: { ui: DemoComponents; label?: string }) {
  const { Stepper, Button } = ui
  const [step, setStep] = useState("shipping")
  const index = checkoutSteps.findIndex(item => item.id === step)
  return <div className="flex w-full flex-col gap-4">
    <Stepper aria-label={label} current={step} onStepChange={setStep} steps={checkoutSteps} />
    <div className="flex gap-2">
      <Button variant="outline" size="sm" disabled={index === 0} onClick={() => setStep(checkoutSteps[index - 1].id)}>Back</Button>
      <Button size="sm" disabled={index === checkoutSteps.length - 1} onClick={() => setStep(checkoutSteps[index + 1].id)}>Continue</Button>
    </div>
  </div>
}

function StepperVerticalDemo({ ui }: { ui: DemoComponents }) {
  const { Stepper } = ui
  const [step, setStep] = useState("domain")
  return <Stepper aria-label="Setup progress" orientation="vertical" current={step} onStepChange={setStep} className="w-full max-w-xs" steps={[
    { id: "project", label: "Create project" },
    { id: "repository", label: "Connect repository", error: true, description: "Permission denied" },
    { id: "domain", label: "Add a domain" },
    { id: "deploy", label: "Deploy" },
  ]} />
}

function SplitLayoutDetailsDemo({ ui, label = "Invoice details" }: { ui: DemoComponents; label?: string }) {
  const { SplitLayout, SplitLayoutMain, SplitLayoutAside, SplitLayoutTrigger, DescriptionList, DescriptionListItem, DescriptionListTerm, DescriptionListDetails } = ui
  return <div className="w-full">
    <SplitLayout asideWidth="12rem" mainMinWidth="16rem">
      <SplitLayoutMain className="rounded-lg border border-border p-4">
        <div className="mb-3 flex items-center justify-between gap-2"><h3 className="text-sm font-medium">Invoice INV-1042</h3><SplitLayoutTrigger aria-label="Details panel" /></div>
        <p className="text-sm text-muted-foreground">Northwind ordered 25 seats of the Pro plan. The invoice was sent on October 1 and is due in 14 days.</p>
      </SplitLayoutMain>
      <SplitLayoutAside aria-label={label} className="rounded-lg border border-border p-4">
        <DescriptionList><DescriptionListItem><DescriptionListTerm>Status</DescriptionListTerm><DescriptionListDetails>Sent</DescriptionListDetails></DescriptionListItem><DescriptionListItem><DescriptionListTerm>Amount</DescriptionListTerm><DescriptionListDetails>$1,250.00</DescriptionListDetails></DescriptionListItem><DescriptionListItem><DescriptionListTerm>Due</DescriptionListTerm><DescriptionListDetails>Oct 15</DescriptionListDetails></DescriptionListItem></DescriptionList>
      </SplitLayoutAside>
    </SplitLayout>
  </div>
}

function SplitLayoutStartDemo({ ui }: { ui: DemoComponents }) {
  const { SplitLayout, SplitLayoutMain, SplitLayoutAside, SplitLayoutTrigger, Checkbox } = ui
  return <div className="w-full">
    <SplitLayout asideWidth="10rem" mainMinWidth="16rem" defaultCollapsed>
      <SplitLayoutAside aria-label="Filters" className="flex flex-col gap-2 rounded-lg border border-border p-4 text-sm">
        {["Active", "Paused", "Archived"].map(label => <label key={label} className="flex items-center gap-2"><Checkbox defaultChecked={label === "Active"} />{label}</label>)}
      </SplitLayoutAside>
      <SplitLayoutMain className="rounded-lg border border-border p-4">
        <div className="mb-3 flex items-center gap-2"><SplitLayoutTrigger aria-label="Filters panel" /><h3 className="text-sm font-medium">24 results</h3></div>
        <p className="text-sm text-muted-foreground">Open the filters panel to narrow the results.</p>
      </SplitLayoutMain>
    </SplitLayout>
  </div>
}

const destinations = ["Berlin", "Boston", "Lisbon", "London", "Madrid", "Montréal"]

async function loadCities(query: string, signal: AbortSignal, cursor = "0") {
  signal.throwIfAborted()
  const matches = destinations.filter(city => city.toLowerCase().includes(query.toLowerCase()))
  const start = Number(cursor)
  const items = matches.slice(start, start + 3).map(label => ({ label, value: label }))
  return { items, nextCursor: start + 3 < matches.length ? String(start + 3) : undefined }
}

const renderNumberInput: Render = ({ NumberInput }) => (
  <div className="grid w-full max-w-xs grid-cols-1 gap-2">
    <span className="text-sm font-medium">Team seats</span>
    <NumberInput aria-label="Team seats" min={1} max={20} defaultValue={4} />
  </div>
)

async function simulateUpload() {
  await new Promise(resolve => setTimeout(resolve, 900))
}

function RetryUpload({ ui: { FileUpload } }: { ui: DemoComponents }) {
  const attempted = useRef(new WeakSet<File>())
  async function upload(file: File, signal: AbortSignal) {
    await simulateUpload()
    if (signal.aborted) return
    if (!attempted.current.has(file)) {
      attempted.current.add(file)
      throw new Error("Offline")
    }
  }
  return <FileUpload label="Choose PDFs" accept=".pdf" maxBytes={2000000} upload={upload} />
}

const renderTagInput: Render = ({ TagInput }) => (
  <div className="grid w-full max-w-xs grid-cols-1 gap-2">
    <span className="text-sm font-medium">Project tags</span>
    <TagInput label="Project tags" defaultValue={["Design", "React"]} maxTags={4} placeholder="Add a tag" />
  </div>
)

const renderAsyncCombobox: Render = ({ AsyncCombobox }) => (
  <div className="grid w-full max-w-xs grid-cols-1 gap-2">
    <span className="text-sm font-medium">Destination</span>
    <AsyncCombobox label="Destination" placeholder="Search cities" loadOptions={loadCities} />
  </div>
)

const renderListbox: Render = ({ Listbox, ListboxLabel, ListboxList, ListboxItem }) => (
  <div className="w-full max-w-xs">
    <Listbox multiple defaultValue={["email"]}>
      <ListboxLabel>Notifications</ListboxLabel>
      <ListboxList>
        <ListboxItem value="email">Email</ListboxItem>
        <ListboxItem value="push">Push notifications</ListboxItem>
        <ListboxItem value="sms">Text message</ListboxItem>
      </ListboxList>
    </Listbox>
  </div>
)

const renderAutocomplete: Render = ({ Autocomplete, AutocompleteInput, AutocompleteContent, AutocompleteEmpty, AutocompleteList, AutocompleteItem }) => (
  <div className="grid w-full max-w-xs grid-cols-1 gap-2">
    <span className="text-sm font-medium">Job title</span>
    <Autocomplete items={["Designer", "Developer", "Writer"]}>
      <AutocompleteInput aria-label="Job title" placeholder="Job title" />
      <AutocompleteContent>
        <AutocompleteEmpty>No matches</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  </div>
)

const renderMeter: Render = ({ Meter }) => (
  <div className="w-full max-w-xs">
    <Meter value={68}>Storage used</Meter>
  </div>
)

const renderPreviewCard: Render = ({ PreviewCard, PreviewCardTrigger, PreviewCardContent }) => (
  <div className="flex w-full justify-center">
    <PreviewCard>
      <PreviewCardTrigger href="/components/button" className="underline">Button</PreviewCardTrigger>
      <PreviewCardContent>Explore button sizes, loading states and icon actions.</PreviewCardContent>
    </PreviewCard>
  </div>
)

const renderContextMenu: Render = ({ ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem }) => (
  <div className="w-full max-w-xs">
    <ContextMenu>
      <ContextMenuTrigger tabIndex={0} className="rounded-lg border border-border p-4">
        Right-click here or <button type="button" className="underline" onClick={() => window.print()}>print page</button>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => window.print()}>Print page</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  </div>
)

const renderToolbar: Render = ({ Toolbar, ToolbarButton, ToolbarSeparator }) => (
  <div className="w-full max-w-xs">
    <Toolbar aria-label="Page tools">
      <ToolbarButton onClick={() => window.scrollTo(0, 0)}>Top</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton onClick={() => window.print()}>Print</ToolbarButton>
    </Toolbar>
  </div>
)

const renderMenubar: Render = ({ Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem }) => (
  <div className="w-full max-w-xs">
    <Menubar aria-label="Document commands">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => window.print()}>Print</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => window.scrollTo(0, 0)}>Scroll to top</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  </div>
)

const renderers: Record<string, { preview: Render; examples: Record<string, Render> }> = {
  button: {
    preview: ({ Button }) => <Button>Create project</Button>,
    examples: {
      "button-variants": ({ Button }) => <div className="showcase-button-row"><Button>Save</Button><Button variant="secondary">Duplicate</Button><Button variant="outline">Cancel</Button><Button variant="ghost">Discard</Button><Button variant="destructive">Delete</Button><Button variant="link">Show details</Button></div>,
      "button-as-link": ({ Button }) => <Button render={<a href="/docs" />}>Read documentation</Button>,
      "button-sizes": ({ Button }) => <div className="showcase-button-row items-center"><Button size="sm">Small</Button><Button>Medium</Button><Button size="lg">Large</Button><Button size="icon" aria-label="Add"><PlusIcon aria-hidden="true" className="size-4" /></Button></div>,
      "button-loading": ui => <ButtonLoadingExample ui={ui} />,
      "button-disabled": ({ Button }) => <div className="showcase-button-row"><Button disabled>Save</Button><Button variant="outline" disabled>No access</Button></div>,
    },
  },
  field: {
    preview: ui => <EmailExample ui={ui} />,
    examples: {
      "field-validation": ui => <EmailExample ui={ui} />,
      "field-description": ({ Field, FieldLabel, FieldControl, FieldDescription }) => <div className="showcase-example-form"><Field name="project"><FieldLabel>Project name</FieldLabel><FieldControl placeholder="My next project" /><FieldDescription>You can change it later.</FieldDescription></Field></div>,
      "field-disabled": ({ Field, FieldLabel, FieldControl, FieldDescription }) => <div className="showcase-example-form"><Field name="workspace" disabled><FieldLabel>Workspace</FieldLabel><FieldControl value="Acme Studio" /><FieldDescription>Managed by your organization.</FieldDescription></Field></div>,
    },
  },
  input: {
    preview: ({ Input }) => <label className="showcase-example-form">Name<Input placeholder="Your name" /></label>,
    examples: {
      "input-validation": ui => <TextControlExample ui={ui} multiline={false} />,
      "input-disabled": ({ Input }) => <label className="showcase-example-form">Reference<Input disabled defaultValue="ZUNO project" /></label>,
      "input-readonly": ({ Input }) => <label className="showcase-example-form">Reference<Input readOnly defaultValue="ZUNO project" /></label>,
    },
  },
  textarea: {
    preview: ({ Textarea }) => <label className="showcase-example-form">Message<Textarea placeholder="Write your message…" /></label>,
    examples: {
      "textarea-validation": ui => <TextControlExample ui={ui} multiline={true} />,
      "textarea-disabled": ({ Textarea }) => <label className="showcase-example-form">Reference<Textarea disabled defaultValue="ZUNO project" /></label>,
      "textarea-readonly": ({ Textarea }) => <label className="showcase-example-form">Reference<Textarea readOnly defaultValue="ZUNO project" /></label>,
    },
  },
  container: {
    preview: ({ Container }) => <Container size="form" className="rounded-lg border border-border bg-muted/40 p-4 text-sm text-muted-foreground">Centered content with a comfortable reading width.</Container>,
    examples: {
      "container-sizes": ({ Container, Stack }) => <Stack gap="2" className="w-full">{(["reading", "form", "content"] as const).map(size => <Container key={size} size={size} className={box + " w-full text-center"}>size=&quot;{size}&quot;</Container>)}</Stack>,
    },
  },
  stack: {
    preview: ({ Stack }) => <Stack gap="4" className="w-full">{["Profile", "Billing", "Security"].map(item => <div key={item} className={box}>{item}</div>)}</Stack>,
    examples: {
      "stack-gap": ({ Stack }) => <Stack gap="4" className="w-full">{["Profile", "Billing", "Security"].map(item => <div key={item} className={box}>{item}</div>)}</Stack>,
    },
  },
  cluster: {
    preview: ({ Cluster }) => <Cluster gap="2" className="w-full">{["Design", "Accessible", "Lightweight", "Editable"].map(tag => <span key={tag} className="rounded-full border border-border bg-muted px-3 py-1 text-sm text-foreground">{tag}</span>)}</Cluster>,
    examples: {
      "cluster-tags": ({ Cluster }) => <Cluster gap="2" className="w-full">{["Design", "Accessible", "Lightweight", "Editable", "Base UI", "Tailwind"].map(tag => <span key={tag} className="rounded-full border border-border bg-muted px-3 py-1 text-sm text-foreground">{tag}</span>)}</Cluster>,
      "cluster-between": ({ Cluster, Button }) => <Cluster align="between" className="w-full"><span className="text-sm font-medium">Team members</span><Button size="sm">Invite</Button></Cluster>,
    },
  },
  "responsive-grid": {
    preview: ({ ResponsiveGrid }) => <ResponsiveGrid min="9rem" gap="4" className="w-full">{["One", "Two", "Three", "Four"].map(item => <div key={item} className={box + " text-center"}>{item}</div>)}</ResponsiveGrid>,
    examples: {
      "grid-cards": ({ ResponsiveGrid }) => <ResponsiveGrid min="9rem" gap="4" className="w-full">{["One", "Two", "Three", "Four", "Five", "Six"].map(item => <div key={item} className={box + " text-center"}>{item}</div>)}</ResponsiveGrid>,
    },
  },
  card: {
    preview: ({ Card, CardHeader, CardTitle, CardDescription, CardContent }) => <Card className="w-full max-w-sm"><CardHeader><CardTitle>Pro plan</CardTitle><CardDescription>Billed monthly, cancel anytime.</CardDescription></CardHeader><CardContent className="text-sm text-muted-foreground">Real-time collaboration, history and priority support.</CardContent></Card>,
    examples: {
      "card-basic": ({ Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button }) => <Card className="w-full max-w-sm"><CardHeader><CardTitle>Pro plan</CardTitle><CardDescription>Billed monthly, cancel anytime.</CardDescription></CardHeader><CardContent className="text-sm text-muted-foreground">Real-time collaboration, history and priority support.</CardContent><CardFooter><Button>Choose plan</Button><Button variant="outline">Compare</Button></CardFooter></Card>,
    },
  },
  badge: {
    preview: ({ Badge }) => <Badge>New</Badge>,
    examples: {
      "badge-variants": ({ Badge }) => <div className="showcase-button-row"><Badge>New</Badge><Badge variant="secondary">Beta</Badge><Badge variant="outline">v1.0</Badge><Badge variant="destructive">Deprecated</Badge></div>,
    },
  },
  separator: {
    preview: ({ Separator }) => <div className="w-full"><div className="text-sm">Section A</div><Separator className="my-3" /><div className="text-sm">Section B</div></div>,
    examples: {
      "separator-orientation": ({ Separator }) => <div className="w-full"><div className="text-sm">Section A</div><Separator className="my-3" /><div className="text-sm">Section B</div><div className="mt-3 flex h-8 items-center gap-3 text-sm">Left<Separator orientation="vertical" />Right</div></div>,
    },
  },
  skeleton: {
    preview: ({ Skeleton }) => <div className="flex w-full max-w-sm items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex flex-1 flex-col gap-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/2" /></div></div>,
    examples: {
      "skeleton-card": ({ Skeleton }) => <div className="flex w-full max-w-sm items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex flex-1 flex-col gap-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/2" /></div></div>,
    },
  },
  spinner: {
    preview: ({ Spinner }) => <Spinner className="size-6" />,
    examples: {
      "spinner-sizes": ({ Spinner }) => <div className="showcase-button-row items-center"><Spinner className="size-4" /><Spinner className="size-6" /><Spinner className="size-8 text-muted-foreground" /></div>,
    },
  },
  icon: {
    preview: ({ Icon }) => <Icon icon={BellIcon} size="lg" />,
    examples: {
      "icon-sizes": ({ Icon }) => <div className="showcase-button-row items-center"><Icon icon={BellIcon} size="xs" /><Icon icon={BellIcon} size="sm" /><Icon icon={BellIcon} size="md" /><Icon icon={BellIcon} size="lg" /><Icon icon={BellIcon} size="xl" /></div>,
      "icon-meaningful": ({ Icon }) => <div className="showcase-button-row items-center"><Icon icon={CircleCheckIcon} size="lg" label="Completed" className="text-zuno-success" /><Icon icon={TriangleAlertIcon} size="lg" label="Warning" className="text-zuno-warning" /></div>,
      "icon-in-button": ({ Icon, Button }) => <Button size="icon" aria-label="Add project"><Icon icon={PlusIcon} /></Button>,
    },
  },
  breadcrumb: {
    preview: ui => <Crumbs ui={ui} label="Breadcrumb preview" />,
    examples: {
      "breadcrumb-basic": ui => <Crumbs ui={ui} />,
      "breadcrumb-collapsed": ui => <Crumbs ui={ui} collapsed />,
      "breadcrumb-separator": ui => <Crumbs ui={ui} separator="/" label="Component path" />,
    },
  },
  kbd: {
    preview: ({ Kbd, KbdGroup }) => <KbdGroup><Kbd label="Command">⌘</Kbd><Kbd>K</Kbd></KbdGroup>,
    examples: {
      "kbd-shortcut": ({ Kbd, KbdGroup }) => <div className="flex items-center gap-4"><KbdGroup><Kbd label="Command">⌘</Kbd><Kbd>K</Kbd></KbdGroup><KbdGroup><Kbd label="Control">Ctrl</Kbd><Kbd label="Shift">⇧</Kbd><Kbd>P</Kbd></KbdGroup></div>,
      "kbd-in-button": ({ Kbd, KbdGroup, Button }) => <Button variant="outline" aria-keyshortcuts="Meta+K">Search<KbdGroup className="ms-2"><Kbd label="Command">⌘</Kbd><Kbd>K</Kbd></KbdGroup></Button>,
      "kbd-in-text": ({ Kbd }) => <p className="text-sm text-foreground">Press <Kbd>Esc</Kbd> to close, or <Kbd label="Enter">↵</Kbd> to confirm.</p>,
    },
  },  "native-select": {
    preview: ui => <NativeSelectBasic ui={ui} />,
    examples: {
      "native-select-basic": ui => <NativeSelectBasic ui={ui} />,
      "native-select-groups": ui => <NativeSelectGroups ui={ui} />,
      "native-select-states": ui => <NativeSelectStates ui={ui} />,
    },
  },  item: {
    preview: ({ Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, Button }) => <Item variant="outline" className="w-full max-w-md"><ItemMedia variant="icon">{shieldIcon}</ItemMedia><ItemContent><ItemTitle>Two-factor authentication</ItemTitle><ItemDescription>Add a second step when you sign in, with an app or a security key.</ItemDescription></ItemContent><ItemActions><Button size="sm" variant="outline">Enable</Button></ItemActions></Item>,
    examples: {
      "item-basic": ({ Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, Button }) => <Item variant="outline" className="w-full max-w-md"><ItemMedia variant="icon">{shieldIcon}</ItemMedia><ItemContent><ItemTitle>Two-factor authentication</ItemTitle><ItemDescription>Add a second step when you sign in, with an app or a security key.</ItemDescription></ItemContent><ItemActions><Button size="sm" variant="outline">Enable</Button></ItemActions></Item>,
      "item-list": ui => <ItemPeople ui={ui} />,
      "item-link": ({ Item, ItemContent, ItemTitle, ItemDescription, ItemActions }) => <div className="flex w-full max-w-md flex-col gap-2">{[["Billing", "Plan, invoices and payment method."], ["Notifications", "Email and push preferences."]].map(([title, description]) => <Item key={title} variant="outline" render={<a href="#" onClick={preventNav} />}><ItemContent><ItemTitle>{title}</ItemTitle><ItemDescription>{description}</ItemDescription></ItemContent><ItemActions>{chevronEndIcon}</ItemActions></Item>)}</div>,
      "item-variants": ({ Item, ItemContent, ItemTitle, ItemDescription, ItemFooter, Badge }) => <div className="flex w-full max-w-md flex-col gap-3">
        <Item><ItemContent><ItemTitle>Default</ItemTitle><ItemDescription>No frame; sits on the page surface.</ItemDescription></ItemContent></Item>
        <Item variant="outline"><ItemContent><ItemTitle>Outline</ItemTitle><ItemDescription>A border for rows that stand alone.</ItemDescription></ItemContent></Item>
        <Item variant="muted"><ItemContent><ItemTitle>Quarterly report <Badge variant="secondary">Draft</Badge></ItemTitle><ItemDescription>Revenue, churn and the hiring plan.</ItemDescription></ItemContent><ItemFooter className="text-xs text-muted-foreground"><span>Edited 2 h ago</span><span>3 comments</span></ItemFooter></Item>
      </div>,
    },
  },  typography: {
    preview: ui => <TypographyArticle ui={ui} />,
    examples: {
      "typography-article": ui => <TypographyArticle ui={ui} />,
      "typography-levels": ({ typography }) => <section aria-labelledby="typography-billing" className="flex w-full max-w-md flex-col gap-2"><h3 id="typography-billing" className={typography.h1}>Billing</h3><h4 className={typography.h4}>Payment method</h4><p className={typography.muted}>Visa ending in 4242</p></section>,
      "typography-small": ({ TypographySmall, TypographyMuted, TypographyList, typography }) => <div className="flex w-full max-w-md flex-col gap-4"><div className="flex flex-col gap-1"><TypographySmall>Email address</TypographySmall><TypographyMuted>We only use it for receipts.</TypographyMuted><p className={typography.caption}>Updated 2 min ago</p></div><TypographyList ordered><li>Create a project</li><li>Invite your team</li><li>Connect a domain</li></TypographyList></div>,
    },
  },



  pagination: {
    preview: ui => <Pages ui={ui} label="Pagination preview" total={12} initial={6} />,
    examples: {
      "pagination-basic": ui => <Pages ui={ui} />,
      "pagination-range": ui => <Pages ui={ui} label="Search pages" total={12} initial={1} />,
      "pagination-router": ({ Pagination, PaginationContent, PaginationItem, paginationLinkClass }) => <Pagination aria-label="Results pages"><PaginationContent>{[1, 2, 3].map(p => <PaginationItem key={p}><a href="#" onClick={preventNav} className={paginationLinkClass} aria-current={p === 2 ? "page" : undefined}>{p}</a></PaginationItem>)}</PaginationContent></Pagination>,
    },
  },
  "button-group": {
    preview: ({ ButtonGroup, Button }) => <ButtonGroup aria-label="Message actions"><Button variant="outline">Archive</Button><Button variant="outline">Report</Button><Button variant="outline">Snooze</Button></ButtonGroup>,
    examples: {
      "button-group-outline": ({ ButtonGroup, Button, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }) => <ButtonGroup aria-label="Message actions"><Button variant="outline">Archive</Button><Button variant="outline">Report</Button><DropdownMenu><DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="More actions" />}>{moreIcon}</DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem>Snooze</DropdownMenuItem><DropdownMenuItem>Mark as unread</DropdownMenuItem></DropdownMenuContent></DropdownMenu></ButtonGroup>,
      "button-group-split": ({ ButtonGroup, ButtonGroupSeparator, Button, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }) => <ButtonGroup aria-label="Publish"><Button>Publish</Button><ButtonGroupSeparator /><DropdownMenu><DropdownMenuTrigger render={<Button size="icon" aria-label="Publish options" />}>{chevronDownIcon}</DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem>Schedule</DropdownMenuItem><DropdownMenuItem>Save as draft</DropdownMenuItem></DropdownMenuContent></DropdownMenu></ButtonGroup>,
      "button-group-vertical": ({ ButtonGroup, Button }) => <ButtonGroup orientation="vertical" aria-label="Zoom"><Button variant="outline" size="icon" aria-label="Zoom in"><PlusIcon aria-hidden="true" className="size-4" /></Button><Button variant="outline" size="icon" aria-label="Zoom out">{minusIcon}</Button></ButtonGroup>,
    },
  },  "aspect-ratio": {
    preview: ({ AspectRatio }) => <div className="w-full max-w-sm"><AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg bg-muted"><img src={landscape} alt="Mountains at dusk" className="object-cover" /></AspectRatio></div>,
    examples: {
      "aspect-ratio-image": ({ AspectRatio }) => <div className="w-full max-w-sm"><AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg bg-muted"><img src={landscape} alt="Mountain lake at dawn" className="object-cover" /></AspectRatio></div>,
      "aspect-ratio-square": ({ AspectRatio, ResponsiveGrid }) => <ResponsiveGrid min="6rem" className="w-full max-w-md">{["Inbox", "Drafts", "Sent", "Archive"].map(name => <AspectRatio key={name} className="rounded-lg bg-muted"><div className="flex items-center justify-center text-sm text-muted-foreground">{name}</div></AspectRatio>)}</ResponsiveGrid>,
      "aspect-ratio-card": ({ AspectRatio, Card, CardTitle, CardDescription }) => <Card className="w-full max-w-xs overflow-hidden p-0"><AspectRatio ratio={4 / 3} className="bg-muted"><img src={landscape} alt="Cabin by the lake" className="object-cover" /></AspectRatio><div className="p-4"><CardTitle>Lakeside cabin</CardTitle><CardDescription>Sleeps four · 2 h from the city</CardDescription></div></Card>,
    },
  },

  label: {
    preview: ({ Label }) => <Label>Email</Label>,
    examples: {
      "label-input": ({ Label, Input }) => <div className="showcase-example-form"><Label htmlFor="demo-name">Full name</Label><Input id="demo-name" placeholder="Your name" /></div>,
    },
  },
  empty: {
    preview: ({ Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyActions, Button }) => <Empty className="w-full"><EmptyMedia aria-hidden="true">{strokeIcon(controlPaths.folder)}</EmptyMedia><EmptyTitle>No projects yet</EmptyTitle><EmptyDescription>Create your first project to start collaborating with your team.</EmptyDescription><EmptyActions><Button>Create project</Button></EmptyActions></Empty>,
    examples: {
      "empty-basic": ({ Empty, EmptyMedia, EmptyTitle, EmptyDescription, EmptyActions, Button }) => <Empty className="w-full"><EmptyMedia aria-hidden="true">{strokeIcon(controlPaths.folder)}</EmptyMedia><EmptyTitle>No projects yet</EmptyTitle><EmptyDescription>Create your first project to start collaborating with your team.</EmptyDescription><EmptyActions><Button>Create project</Button><Button variant="outline">Import</Button></EmptyActions></Empty>,
    },
  },
  table: {
    preview: ui => <TableProjects ui={ui} />,
    examples: {
      "table-basic": ui => <TableProjects ui={ui} caption />,
      "table-compact": ({ Table, TableHeader, TableBody, TableRow, TableHead, TableCell }) => <Table density="compact" containerProps={{ className: "max-w-xl rounded-lg border border-border" }}><TableHeader><TableRow><TableHead>Event</TableHead><TableHead>User</TableHead><TableHead className="text-end">Time</TableHead></TableRow></TableHeader><TableBody>{[["Project created", "Ana", "09:12"], ["Member invited", "Luis", "09:30"], ["Budget updated", "Ana", "10:05"], ["File uploaded", "Marta", "10:41"]].map(([name, user, time]) => <TableRow key={name + time}><TableCell>{name}</TableCell><TableCell className="text-muted-foreground">{user}</TableCell><TableCell className="text-end tabular-nums">{time}</TableCell></TableRow>)}</TableBody></Table>,
      "table-selection": ui => <TableSelectionExample ui={ui} />,
      "table-empty": ({ Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Empty, EmptyTitle, EmptyDescription }) => <Table containerProps={{ className: "max-w-xl" }}><TableHeader><TableRow><TableHead>Project</TableHead><TableHead>Owner</TableHead><TableHead className="text-end">Budget</TableHead></TableRow></TableHeader><TableBody><TableRow className="hover:bg-transparent"><TableCell colSpan={3}><Empty className="border-0"><EmptyTitle>No matching projects</EmptyTitle><EmptyDescription>Try a different search or clear the filters.</EmptyDescription></Empty></TableCell></TableRow></TableBody></Table>,
    },
  },
  alert: {
    preview: ({ Alert, AlertContent, AlertTitle, AlertDescription }) => <Alert variant="success" className="w-full"><AlertContent><AlertTitle>Changes saved</AlertTitle><AlertDescription>Your settings were updated successfully.</AlertDescription></AlertContent></Alert>,
    examples: {
      "alert-variants": ({ Alert, AlertContent, AlertTitle, AlertDescription }) => <div className="flex w-full flex-col gap-2"><Alert variant="success"><AlertContent><AlertTitle>Changes saved</AlertTitle><AlertDescription>Your settings were updated successfully.</AlertDescription></AlertContent></Alert><Alert variant="warning"><AlertContent><AlertTitle>Storage almost full</AlertTitle><AlertDescription>You are using 90% of your storage.</AlertDescription></AlertContent></Alert><Alert variant="destructive"><AlertContent><AlertTitle>Could not publish</AlertTitle><AlertDescription>Check your connection and try again.</AlertDescription></AlertContent></Alert></div>,
      "alert-composed": ({ Alert, AlertContent, AlertTitle, AlertDescription }) => <Alert variant="info" className="w-full">{strokeIcon(controlPaths.info)}<AlertContent><AlertTitle>New version available</AlertTitle><AlertDescription>Update to get the latest improvements.</AlertDescription></AlertContent></Alert>,
    },
  },
  "page-header": {
    preview: ({ PageHeader, PageHeaderContent, PageHeaderHeading, PageHeaderDescription, PageHeaderActions, Button }) => <PageHeader className="w-full"><PageHeaderContent><PageHeaderHeading>Projects</PageHeaderHeading><PageHeaderDescription>Manage and organize your work.</PageHeaderDescription></PageHeaderContent><PageHeaderActions><Button>New project</Button></PageHeaderActions></PageHeader>,
    examples: {
      "page-header-basic": ({ PageHeader, PageHeaderContent, PageHeaderHeading, PageHeaderDescription, PageHeaderActions, Button }) => <PageHeader className="w-full"><PageHeaderContent><PageHeaderHeading>Projects</PageHeaderHeading><PageHeaderDescription>Manage and organize your work.</PageHeaderDescription></PageHeaderContent><PageHeaderActions><Button variant="outline">Import</Button><Button>New project</Button></PageHeaderActions></PageHeader>,
    },
  },
  "section-header": {
    preview: ui => <SectionHeaderBasic ui={ui} />,
    examples: {
      "section-header-basic": ui => <SectionHeaderBasic ui={ui} />,
      "section-header-meta": ui => <SectionHeaderWithMeta ui={ui} />,
      "section-header-nested": ui => <SectionHeaderNested ui={ui} />,
    },
  },
  "form-section": {
    preview: ({ FormSection, FormSectionHeader, FormSectionTitle, FormSectionDescription, FormSectionContent, Field, FieldLabel, FieldControl }) => <FormSection className="w-full max-w-md"><FormSectionHeader><FormSectionTitle>Profile</FormSectionTitle><FormSectionDescription>How others see you.</FormSectionDescription></FormSectionHeader><FormSectionContent><Field name="name"><FieldLabel>Name</FieldLabel><FieldControl placeholder="Your name" /></Field></FormSectionContent></FormSection>,
    examples: {
      "form-section-basic": ({ FormSection, FormSectionHeader, FormSectionTitle, FormSectionDescription, FormSectionContent, Field, FieldLabel, FieldControl }) => <FormSection className="w-full max-w-md"><FormSectionHeader><FormSectionTitle>Profile</FormSectionTitle><FormSectionDescription>How others see you.</FormSectionDescription></FormSectionHeader><FormSectionContent><Field name="name"><FieldLabel>Name</FieldLabel><FieldControl placeholder="Your name" /></Field><Field name="bio"><FieldLabel>Bio</FieldLabel><FieldControl placeholder="About you" /></Field></FormSectionContent></FormSection>,
    },
  },
  "status-badge": {
    preview: ({ StatusBadge }) => <StatusBadge status="success">Active</StatusBadge>,
    examples: {
      "status-badge-states": ({ StatusBadge }) => <div className="showcase-button-row"><StatusBadge status="success">Active</StatusBadge><StatusBadge status="warning">Pending</StatusBadge><StatusBadge status="error">Failed</StatusBadge><StatusBadge status="info">In review</StatusBadge><StatusBadge status="neutral" indicator={false}>Draft</StatusBadge></div>,
    },
  },
  "save-indicator": {
    preview: ui => <SaveIndicatorEditor ui={ui} />,
    examples: {
      "save-indicator-states": ({ SaveIndicator }) => <div className="flex flex-col items-start gap-2"><SaveIndicator status="idle" /><SaveIndicator status="dirty" /><SaveIndicator status="saving" /><SaveIndicator status="saved">Saved at 14:32</SaveIndicator><SaveIndicator status="error" /></div>,
      "save-indicator-editor": ui => <SaveIndicatorEditor ui={ui} />,
    },
  },
  "confirm-action": {
    preview: ui => <ConfirmDestructive ui={ui} />,
    examples: {
      "confirm-action-destructive": ui => <ConfirmDestructive ui={ui} />,
      "confirm-action-error": ui => <ConfirmWithError ui={ui} />,
      "confirm-action-menu": ui => <ConfirmFromMenu ui={ui} />,
    },
  },
  "connection-status": {
    preview: ui => <ConnectionSocketDemo ui={ui} />,
    examples: {
      "connection-status-states": ({ ConnectionStatus }) => <div className="flex flex-col items-start gap-2"><ConnectionStatus status="connected">Live · 42 ms</ConnectionStatus><ConnectionStatus status="connecting">Reconnecting…</ConnectionStatus><ConnectionStatus status="degraded" /><ConnectionStatus status="disconnected" /></div>,
      "connection-status-socket": ui => <ConnectionSocketDemo ui={ui} />,
    },
  },
  "data-toolbar": {
    preview: ui => <DataToolbarTableDemo ui={ui} label="Projects preview" />,
    examples: {
      "data-toolbar-table": ui => <DataToolbarTableDemo ui={ui} />,
      "data-toolbar-filters": ui => <DataToolbarFiltersDemo ui={ui} />,
    },
  },
  "bulk-actions-bar": {
    preview: ui => <BulkActionsTableDemo ui={ui} label="Invoices preview" />,
    examples: {
      "bulk-actions-bar-table": ui => <BulkActionsTableDemo ui={ui} />,
      "bulk-actions-bar-label": ui => <BulkActionsLabelDemo ui={ui} />,
    },
  },
  "comparison-table": {
    preview: ({ ComparisonTable }) => <ComparisonTable caption="Plan comparison" highlight="pro" columns={planColumns} groups={planGroups} />,
    examples: {
      "comparison-table-plans": ({ ComparisonTable }) => <ComparisonTable caption="Compare plans" highlight="pro" columns={planColumns} groups={planGroups} />,
      "comparison-table-simple": ({ ComparisonTable }) => <ComparisonTable caption="Storage options" dimensionLabel="Capability" columns={[{ key: "standard", label: "Standard" }, { key: "archive", label: "Archive" }]} rows={[{ label: "Retrieval", values: { standard: "Instant", archive: "Within 12 hours" } }, { label: "Price per GB", values: { standard: "$0.023", archive: "$0.004" } }, { label: "Versioning", values: { standard: true, archive: false } }]} />,
    },
  },
  timeline: {
    preview: ui => <TimelineActivity ui={ui} />,
    examples: {
      "timeline-activity": ui => <TimelineActivity ui={ui} />,
      "timeline-icons": ({ Timeline, TimelineItem, TimelineHeader, TimelineTitle, TimelineTime, TimelineDescription }) => <Timeline className="w-full max-w-md">
        <TimelineItem icon={<GitCommitIcon />}><TimelineHeader><TimelineTitle>Luis Gómez pushed 3 commits</TimelineTitle><TimelineTime dateTime="2026-10-03T09:15">9:15</TimelineTime></TimelineHeader><TimelineDescription>to feature/checkout-discounts</TimelineDescription></TimelineItem>
        <TimelineItem icon={<MessageSquareIcon />}><TimelineHeader><TimelineTitle>Sara Kim commented</TimelineTitle><TimelineTime dateTime="2026-10-03T10:02">10:02</TimelineTime></TimelineHeader><TimelineDescription>“Can we keep the old coupon field for one more release?”</TimelineDescription></TimelineItem>
        <TimelineItem icon={<TagIcon />}><TimelineHeader><TimelineTitle>Released v2.4.0</TimelineTitle><TimelineTime dateTime="2026-10-03T16:40">16:40</TimelineTime></TimelineHeader></TimelineItem>
      </Timeline>,
    },
  },
  "user-menu": {
    preview: ui => <UserMenuSidebarDemo ui={ui} />,
    examples: {
      "user-menu-sidebar": ui => <UserMenuSidebarDemo ui={ui} />,
      "user-menu-compact": ui => <UserMenuCompactDemo ui={ui} />,
    },
  },
  "workspace-switcher": {
    preview: ui => <WorkspaceSwitcherDemo ui={ui} />,
    examples: {
      "workspace-switcher-basic": ui => <WorkspaceSwitcherDemo ui={ui} />,
    },
  },
  "command-palette": {
    preview: ui => <CommandPaletteDemo ui={ui} />,
    examples: {
      "command-palette-basic": ui => <CommandPaletteDemo ui={ui} hotkey={false} />,
    },
  },
  "page-navigation": {
    preview: ui => <PageNavigationDemo ui={ui} label="Article sections preview" />,
    examples: {
      "page-navigation-article": ui => <PageNavigationDemo ui={ui} />,
    },
  },
  stepper: {
    preview: ui => <StepperFlowDemo ui={ui} label="Checkout progress preview" />,
    examples: {
      "stepper-flow": ui => <StepperFlowDemo ui={ui} />,
      "stepper-vertical": ui => <StepperVerticalDemo ui={ui} />,
    },
  },
  "split-layout": {
    preview: ui => <SplitLayoutDetailsDemo ui={ui} label="Invoice details preview" />,
    examples: {
      "split-layout-details": ui => <SplitLayoutDetailsDemo ui={ui} />,
      "split-layout-start": ui => <SplitLayoutStartDemo ui={ui} />,
    },
  },
  "number-input": {
    preview: renderNumberInput,
    examples: { "number-input-basic": renderNumberInput },
  },
  "file-upload": {
    preview: ({ FileUpload }) => (
      <div className="mx-auto grid w-full max-w-md gap-3">
        <FileUpload label="Choose files" upload={simulateUpload} />
        <p className="text-sm text-muted-foreground">Simulated uploads. Files stay on this device.</p>
      </div>
    ),
    examples: { "file-upload-retry": ui => <RetryUpload ui={ui} /> },
  },
  "inline-edit": {
    preview: ({ InlineEdit }) => <InlineEdit className="mx-auto w-full max-w-sm" label="Project name" defaultValue="Atlas" validate={name => name.trim() ? undefined : "Enter a project name."} />,
    examples: {
      "inline-edit-save": ({ InlineEdit }) => (
        <InlineEdit className="w-full max-w-sm" label="Workspace" defaultValue="Northwind"
          messages={{ failed: "This name is taken." }}
          onSave={async name => {
            await new Promise(resolve => setTimeout(resolve, 500))
            if (name.trim() === "Atlas") throw new Error()
          }} />
      ),
    },
  },
  "code-block": {
    preview: ({ CodeBlock }) => <CodeBlock filename="actions.tsx" language="tsx" code={'import { Button } from "@/components/ui/button"\n\n<Button type="submit">Save changes</Button>'} />,
    examples: { "code-block-wrap": ({ CodeBlock }) => <CodeBlock filename="install.sh" defaultWrap code="npm install --save-dev --save-exact zunoui" /> },
  },
  "tag-input": {
    preview: renderTagInput,
    examples: { "tag-input-basic": renderTagInput },
  },
  "async-combobox": {
    preview: renderAsyncCombobox,
    examples: { "async-combobox-basic": renderAsyncCombobox },
  },
  "listbox": {
    preview: renderListbox,
    examples: { "listbox-basic": renderListbox },
  },
  "autocomplete": {
    preview: renderAutocomplete,
    examples: { "autocomplete-basic": renderAutocomplete },
  },
  "meter": {
    preview: renderMeter,
    examples: { "meter-basic": renderMeter },
  },
  "preview-card": {
    preview: renderPreviewCard,
    examples: { "preview-card-basic": renderPreviewCard },
  },
  "context-menu": {
    preview: renderContextMenu,
    examples: { "context-menu-basic": renderContextMenu },
  },
  "toolbar": {
    preview: renderToolbar,
    examples: { "toolbar-basic": renderToolbar },
  },
  "menubar": {
    preview: renderMenubar,
    examples: { "menubar-basic": renderMenubar },
  },
  "password-input": {
    preview: ({ PasswordInput }) => <div className="showcase-example-form">Password<PasswordInput aria-label="Password" autoComplete="current-password" placeholder="••••••••" /></div>,
    examples: {
      "password-input-basic": ({ PasswordInput }) => <div className="showcase-example-form">Password<PasswordInput aria-label="Password" autoComplete="current-password" placeholder="••••••••" /></div>,
    },
  },
  "search-input": {
    preview: ({ SearchInput }) => <div className="showcase-example-form"><SearchInput placeholder="Search projects…" aria-label="Search projects" /></div>,
    examples: {
      "search-input-basic": ui => <SearchExample ui={ui} />,
    },
  },
  "copy-button": {
    preview: ({ CopyButton }) => <CopyButton value="npx zunoui@beta init">Copy command</CopyButton>,
    examples: {
      "copy-button-basic": ({ CopyButton }) => <CopyButton value="npx zunoui@beta init">Copy command</CopyButton>,
    },
  },
  "description-list": {
    preview: ui => <DescriptionListStacked ui={ui} />,
    examples: {
      "description-list-stacked": ui => <DescriptionListStacked ui={ui} />,
      "description-list-inline": ui => <DescriptionListInline ui={ui} />,
    },
  },
  "stat-card": {
    preview: ui => <StatCardGrid ui={ui} />,
    examples: {
      "stat-card-grid": ui => <StatCardGrid ui={ui} />,
      "stat-card-header": ui => <StatCardWithHeader ui={ui} />,
    },
  },
  "radio-group": {
    preview: ui => <RadioBasic ui={ui} />,
    examples: {
      "radio-group-basic": ui => <RadioBasic ui={ui} />,
      "radio-group-descriptions": ui => <RadioDescriptions ui={ui} />,
      "radio-group-horizontal": ui => <RadioHorizontal ui={ui} />,
      "radio-group-states": ui => <RadioStates ui={ui} />,
    },
  },
  checkbox: {
    preview: ({ Checkbox, Label }) => <div className="flex items-center gap-2"><Checkbox id="cb-preview" defaultChecked /><Label htmlFor="cb-preview">Accept terms</Label></div>,
    examples: {
      "checkbox-states": ({ Checkbox, Label }) => <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2"><Checkbox id="cb-a" defaultChecked /><Label htmlFor="cb-a">Accept terms</Label></div>
        <div className="flex items-center gap-2"><Checkbox id="cb-b" /><Label htmlFor="cb-b">Receive updates</Label></div>
        <div className="flex items-center gap-2"><Checkbox id="cb-c" indeterminate /><Label htmlFor="cb-c">Partial selection</Label></div>
        <div className="flex items-center gap-2"><Checkbox id="cb-d" disabled /><Label htmlFor="cb-d">Unavailable</Label></div>
      </div>,
    },
  },
  switch: {
    preview: ({ Switch, Label }) => <div className="flex items-center gap-3"><Switch id="sw-preview" defaultChecked /><Label htmlFor="sw-preview">Notifications</Label></div>,
    examples: {
      "switch-states": ({ Switch, Label }) => <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3"><Switch id="sw-a" defaultChecked /><Label htmlFor="sw-a">Notifications</Label></div>
        <div className="flex items-center gap-3"><Switch id="sw-b" /><Label htmlFor="sw-b">Compact mode</Label></div>
        <div className="flex items-center gap-3"><Switch id="sw-c" disabled /><Label htmlFor="sw-c">Sync</Label></div>
      </div>,
    },
  },
  tabs: {
    preview: ({ Tabs, TabsList, TabsTab, TabsPanel }) => <Tabs defaultValue="account" className="w-full max-w-md"><TabsList aria-label="Settings"><TabsTab value="account">Account</TabsTab><TabsTab value="security">Security</TabsTab></TabsList><TabsPanel value="account" className="p-4 text-sm text-muted-foreground">Your account details.</TabsPanel><TabsPanel value="security" className="p-4 text-sm text-muted-foreground">Password and sessions.</TabsPanel></Tabs>,
    examples: {
      "tabs-basic": ({ Tabs, TabsList, TabsTab, TabsPanel }) => <Tabs defaultValue="account" className="w-full max-w-md"><TabsList aria-label="Settings"><TabsTab value="account">Account</TabsTab><TabsTab value="security">Security</TabsTab><TabsTab value="notifications">Notifications</TabsTab></TabsList><TabsPanel value="account" className="p-4 text-sm text-muted-foreground">Your account details.</TabsPanel><TabsPanel value="security" className="p-4 text-sm text-muted-foreground">Password and sessions.</TabsPanel><TabsPanel value="notifications" className="p-4 text-sm text-muted-foreground">Notification preferences.</TabsPanel></Tabs>,
      "tabs-underline": ({ Tabs, TabsList, TabsTab, TabsPanel }) => <Tabs variant="underline" defaultValue="general" className="w-full max-w-md"><TabsList aria-label="Preferences"><TabsTab value="general">General</TabsTab><TabsTab value="members">Members</TabsTab><TabsTab value="billing">Billing</TabsTab></TabsList><TabsPanel value="general" className="p-4 text-sm text-muted-foreground">General preferences.</TabsPanel><TabsPanel value="members" className="p-4 text-sm text-muted-foreground">Manage the team.</TabsPanel><TabsPanel value="billing" className="p-4 text-sm text-muted-foreground">Plan and payments.</TabsPanel></Tabs>,
      "tabs-ghost": ({ Tabs, TabsList, TabsTab, TabsPanel }) => <Tabs variant="ghost" defaultValue="day" className="w-full max-w-md"><TabsList aria-label="Range"><TabsTab value="day">Day</TabsTab><TabsTab value="week">Week</TabsTab><TabsTab value="month">Month</TabsTab></TabsList><TabsPanel value="day" className="p-4 text-sm text-muted-foreground">Daily view.</TabsPanel><TabsPanel value="week" className="p-4 text-sm text-muted-foreground">Weekly view.</TabsPanel><TabsPanel value="month" className="p-4 text-sm text-muted-foreground">Monthly view.</TabsPanel></Tabs>,
      "tabs-solid": ({ Tabs, TabsList, TabsTab, TabsPanel }) => <Tabs variant="solid" defaultValue="recent" className="w-full max-w-md"><TabsList aria-label="Filter"><TabsTab value="recent">Recent</TabsTab><TabsTab value="pending">Pending</TabsTab><TabsTab value="completed">Completed</TabsTab></TabsList><TabsPanel value="recent" className="p-4 text-sm text-muted-foreground">Recent activity.</TabsPanel><TabsPanel value="pending" className="p-4 text-sm text-muted-foreground">Tasks to do.</TabsPanel><TabsPanel value="completed" className="p-4 text-sm text-muted-foreground">Finished work.</TabsPanel></Tabs>,
      "tabs-icons": ({ Tabs, TabsList, TabsTab, TabsPanel, Icon }) => <Tabs variant="underline" defaultValue="overview" className="w-full max-w-md"><TabsList aria-label="Dashboard"><TabsTab value="overview" className="gap-2"><Icon icon={CircleCheckIcon} /> Overview</TabsTab><TabsTab value="activity" className="gap-2"><Icon icon={BellIcon} /> Activity</TabsTab><TabsTab value="alerts" className="gap-2"><Icon icon={TriangleAlertIcon} /> Alerts</TabsTab></TabsList><TabsPanel value="overview" className="p-4 text-sm text-muted-foreground">General view.</TabsPanel><TabsPanel value="activity" className="p-4 text-sm text-muted-foreground">Recent events.</TabsPanel><TabsPanel value="alerts" className="p-4 text-sm text-muted-foreground">Pending notices.</TabsPanel></Tabs>,
      "tabs-pill": ({ Tabs, TabsList, TabsTab, TabsPanel }) => <Tabs variant="solid" shape="pill" defaultValue="recent" className="w-full max-w-md"><TabsList aria-label="Filter"><TabsTab value="recent">Recent</TabsTab><TabsTab value="pending">Pending</TabsTab><TabsTab value="completed">Completed</TabsTab></TabsList><TabsPanel value="recent" className="p-4 text-sm text-muted-foreground">Recent activity.</TabsPanel><TabsPanel value="pending" className="p-4 text-sm text-muted-foreground">Tasks to do.</TabsPanel><TabsPanel value="completed" className="p-4 text-sm text-muted-foreground">Finished work.</TabsPanel></Tabs>,
      "tabs-underline-top": ({ Tabs, TabsList, TabsTab, TabsPanel }) => <Tabs variant="underline" indicatorPosition="top" defaultValue="general" className="w-full max-w-md"><TabsList aria-label="Preferences"><TabsTab value="general">General</TabsTab><TabsTab value="members">Members</TabsTab><TabsTab value="billing">Billing</TabsTab></TabsList><TabsPanel value="general" className="p-4 text-sm text-muted-foreground">General preferences.</TabsPanel><TabsPanel value="members" className="p-4 text-sm text-muted-foreground">Manage the team.</TabsPanel><TabsPanel value="billing" className="p-4 text-sm text-muted-foreground">Plan and payments.</TabsPanel></Tabs>,
      "tabs-underline-pill": ({ Tabs, TabsList, TabsTab, TabsPanel }) => <Tabs variant="underline" shape="pill" defaultValue="day" className="w-full max-w-md"><TabsList aria-label="Range"><TabsTab value="day">Day</TabsTab><TabsTab value="week">Week</TabsTab><TabsTab value="month">Month</TabsTab></TabsList><TabsPanel value="day" className="p-4 text-sm text-muted-foreground">Daily view.</TabsPanel><TabsPanel value="week" className="p-4 text-sm text-muted-foreground">Weekly view.</TabsPanel><TabsPanel value="month" className="p-4 text-sm text-muted-foreground">Monthly view.</TabsPanel></Tabs>,
    },
  },
  avatar: {
    preview: ({ Avatar, AvatarImage, AvatarFallback }) => <Avatar><AvatarImage src="/missing-avatar.jpg" alt="Ana Ruiz" /><AvatarFallback>AR</AvatarFallback></Avatar>,
    examples: {
      "avatar-fallback": ({ Avatar, AvatarImage, AvatarFallback }) => <div className="showcase-button-row items-center"><Avatar><AvatarImage src="/missing-avatar.jpg" alt="Ana Ruiz" /><AvatarFallback>AR</AvatarFallback></Avatar><Avatar><AvatarImage src="/broken-avatar.jpg" alt="Luis Mora" /><AvatarFallback>LM</AvatarFallback></Avatar><Avatar><AvatarFallback>+3</AvatarFallback></Avatar></div>,
      "avatar-sizes": ({ Avatar, AvatarFallback }) => <div className="showcase-button-row items-center"><Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar><Avatar><AvatarFallback>MD</AvatarFallback></Avatar><Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar></div>,
      "avatar-group": ({ Avatar, AvatarFallback }) => <div className="flex -space-x-2">{["AR", "LM", "TS", "+3"].map(initials => <Avatar key={initials} className="ring-2 ring-background"><AvatarFallback>{initials}</AvatarFallback></Avatar>)}</div>,
    },
  },
  accordion: {
    preview: ui => <AccordionList ui={ui} items={faq} preview defaultValue={["billing"]} />,
    examples: {
      "accordion-basic": ui => <AccordionList ui={ui} items={faq} defaultValue={["billing"]} />,
      "accordion-multiple": ui => <AccordionList ui={ui} items={settingsSections} multiple defaultValue={["profile", "notifications"]} />,
      "accordion-disabled": ({ Accordion, AccordionItem, AccordionTrigger, AccordionContent }) => <Accordion className="max-w-md"><AccordionItem value="overview"><AccordionTrigger headingLevel={2}>Overview</AccordionTrigger><AccordionContent>Usage, members and billing at a glance.</AccordionContent></AccordionItem><AccordionItem value="audit" disabled><AccordionTrigger headingLevel={2}>Audit log (Enterprise)</AccordionTrigger><AccordionContent>Every change with its author and date.</AccordionContent></AccordionItem><AccordionItem value="api"><AccordionTrigger headingLevel={2}>API keys</AccordionTrigger><AccordionContent>Create and revoke keys for integrations.</AccordionContent></AccordionItem></Accordion>,
    },
  },
  collapsible: {
    preview: ui => <CollapsibleRepos ui={ui} />,
    examples: {
      "collapsible-basic": ui => <CollapsibleRepos ui={ui} />,
      "collapsible-details": ({ Collapsible, CollapsibleTrigger, CollapsibleContent, Button }) => <Collapsible defaultOpen className="grid w-full max-w-xs gap-3"><CollapsibleTrigger render={<Button variant="outline" size="sm" className="justify-self-start">Order details</Button>} /><CollapsibleContent><dl className="grid grid-cols-2 gap-2 text-sm"><dt className="text-muted-foreground">Order</dt><dd className="text-foreground">#4821</dd><dt className="text-muted-foreground">Carrier</dt><dd className="text-foreground">DHL Express</dd><dt className="text-muted-foreground">Arrives</dt><dd className="text-foreground">Oct 2</dd></dl></CollapsibleContent></Collapsible>,
    },
  },
  calendar: {
    preview: ui => <CalendarSingle ui={ui} label="Calendar months preview" />,
    examples: {
      "calendar-single": ui => <CalendarSingle ui={ui} />,
      "calendar-range": ui => <CalendarRange ui={ui} />,
      "calendar-disabled": ui => <CalendarDisabled ui={ui} />,
      "calendar-locale": ui => <CalendarLocale ui={ui} />,
    },
  },
  "date-picker": {
    preview: ui => <DatePickerBasic ui={ui} />,
    examples: {
      "date-picker-basic": ui => <DatePickerBasic ui={ui} />,
      "date-picker-range": ui => <DatePickerRange ui={ui} />,
      "date-picker-form": ui => <DatePickerForm ui={ui} />,
      "date-picker-locale": ui => <DatePickerLocale ui={ui} />,
    },
  },
  combobox: {
    preview: ui => <ComboboxBasic ui={ui} />,
    examples: {
      "combobox-basic": ui => <ComboboxBasic ui={ui} />,
      "combobox-groups": ({ Combobox, ComboboxInput, ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxGroup, ComboboxGroupLabel, ComboboxCollection, ComboboxItem }) => <div className="w-full max-w-xs"><Combobox items={comboboxZones}><ComboboxInput placeholder="Search a time zone" aria-label="Time zone" /><ComboboxContent><ComboboxEmpty>No time zone found.</ComboboxEmpty><ComboboxList>{(group: ComboboxZone) => <ComboboxGroup key={group.value} items={group.items}><ComboboxGroupLabel>{group.value}</ComboboxGroupLabel><ComboboxCollection>{(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxCollection></ComboboxGroup>}</ComboboxList></ComboboxContent></Combobox></div>,
      "combobox-multiple": ({ Combobox, ComboboxChips, ComboboxValue, ComboboxChip, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxItem }) => <div className="w-full max-w-sm"><Combobox items={comboboxSkills} multiple defaultValue={["React", "TypeScript"]}><ComboboxChips><ComboboxValue>{(value: string[]) => <>{value.map(item => <ComboboxChip key={item}>{item}</ComboboxChip>)}<ComboboxChipsInput placeholder={value.length ? "" : "Add skills"} aria-label="Skills" /></>}</ComboboxValue></ComboboxChips><ComboboxContent><ComboboxEmpty>No skill found.</ComboboxEmpty><ComboboxList>{(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}</ComboboxList></ComboboxContent></Combobox></div>,
    },
  },  command: {
    preview: ui => <CommandBasic ui={ui} />,
    examples: {
      "command-basic": ui => <CommandBasic ui={ui} />,
      "command-dialog": ui => <CommandDialogDemo ui={ui} />,
    },
  },
  direction: {
    preview: ui => <DirectionDemo ui={ui} />,
    examples: {
      "direction-rtl": ui => <DirectionDemo ui={ui} />,
    },
  },

  "scroll-area": {
    preview: ({ ScrollArea }) => <ScrollArea className="h-72 w-48 rounded-lg border border-border" aria-label="Tags preview"><div className="p-4"><p className="mb-2 text-sm font-medium text-foreground">Tags</p>{scrollTags.map(tag => <div key={tag} className="border-b border-border py-2 text-sm text-foreground">{tag}</div>)}</div></ScrollArea>,
    examples: {
      "scroll-area-list": ({ ScrollArea }) => <ScrollArea className="h-72 w-48 rounded-lg border border-border" aria-label="Tags"><div className="p-4"><p className="mb-2 text-sm font-medium text-foreground">Tags</p>{scrollTags.map(tag => <div key={tag} className="border-b border-border py-2 text-sm text-foreground">{tag}</div>)}</div></ScrollArea>,
      "scroll-area-horizontal": ({ ScrollArea }) => <ScrollArea orientation="horizontal" className="w-full max-w-md rounded-lg border border-border" aria-label="Covers"><div className="flex gap-3 p-4">{scrollCovers.map(cover => <figure key={cover} className="shrink-0"><div className="h-32 w-40 rounded-md bg-muted" /><figcaption className="pt-2 text-xs text-muted-foreground">{cover}</figcaption></figure>)}</div></ScrollArea>,
      "scroll-area-both": ({ ScrollArea }) => <ScrollArea orientation="both" className="h-56 w-full max-w-md rounded-lg border border-border" aria-label="Worker log"><pre className="p-4 font-mono text-xs text-foreground">{scrollLog}</pre></ScrollArea>,
    },
  },
  slider: {
    preview: ui => <ui.Slider defaultValue={40} className="max-w-sm"><SliderRow ui={ui} label="Volume" /></ui.Slider>,
    examples: {
      "slider-basic": ui => <ui.Slider defaultValue={40} className="max-w-sm"><SliderRow ui={ui} label="Volume" /></ui.Slider>,
      "slider-range": ui => <ui.Slider defaultValue={[200, 800]} min={0} max={1000} step={10} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} thumbLabels={["Minimum price", "Maximum price"]} className="max-w-sm"><SliderRow ui={ui} label="Price" /></ui.Slider>,
      "slider-steps": ui => <div className="grid w-full max-w-sm gap-8"><ui.Slider defaultValue={0.5} min={0} max={1} step={0.25} format={{ style: "percent" }}><SliderRow ui={ui} label="Opacity" /></ui.Slider><ui.Slider defaultValue={30} disabled><SliderRow ui={ui} label="Bass (unavailable)" /></ui.Slider></div>,
    },
  },
  progress: {
    preview: ({ Progress, ProgressLabel, ProgressValue }) => <Progress value={60} className="max-w-sm"><div className="flex items-center justify-between"><ProgressLabel>Storage used</ProgressLabel><ProgressValue /></div></Progress>,
    examples: {
      "progress-basic": ({ Progress, ProgressLabel, ProgressValue }) => <Progress value={60} className="max-w-sm"><div className="flex items-center justify-between"><ProgressLabel>Storage used</ProgressLabel><ProgressValue /></div></Progress>,
      "progress-live": ui => <ProgressLive ui={ui} />,
      "progress-indeterminate": ({ Progress, ProgressLabel }) => <Progress value={null} className="max-w-sm"><ProgressLabel>Preparing export…</ProgressLabel></Progress>,
    },
  },
  toggle: {
    preview: ({ Toggle }) => <div className="showcase-button-row"><Toggle aria-label="Bold">{boldIcon}</Toggle><Toggle aria-label="Italic" defaultPressed>{italicIcon}</Toggle><Toggle aria-label="Underline">{underlineIcon}</Toggle></div>,
    examples: {
      "toggle-basic": ({ Toggle }) => <div className="showcase-button-row"><Toggle aria-label="Bold">{boldIcon}</Toggle><Toggle aria-label="Italic" defaultPressed>{italicIcon}</Toggle><Toggle aria-label="Underline">{underlineIcon}</Toggle></div>,
      "toggle-outline": ({ Toggle }) => <Toggle variant="outline" defaultPressed>{starIcon}Starred</Toggle>,
      "toggle-sizes": ({ Toggle }) => <div className="showcase-button-row items-center"><Toggle size="sm" aria-label="Bold, small">{boldIcon}</Toggle><Toggle aria-label="Bold, default">{boldIcon}</Toggle><Toggle size="lg" aria-label="Bold, large">{boldIcon}</Toggle><Toggle aria-label="Bold, disabled" disabled>{boldIcon}</Toggle></div>,
    },
  },
  "toggle-group": {
    preview: ({ ToggleGroup, ToggleGroupItem }) => <ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>{alignments.map(([value, label, d]) => <ToggleGroupItem key={value} value={value} aria-label={label}>{strokeIcon(d)}</ToggleGroupItem>)}</ToggleGroup>,
    examples: {
      "toggle-group-single": ({ ToggleGroup, ToggleGroupItem }) => <ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>{alignments.map(([value, label, d]) => <ToggleGroupItem key={value} value={value} aria-label={label}>{strokeIcon(d)}</ToggleGroupItem>)}</ToggleGroup>,
      "toggle-group-multiple": ({ ToggleGroup, ToggleGroupItem }) => <ToggleGroup multiple aria-label="Formatting" defaultValue={["bold"]}><ToggleGroupItem value="bold" aria-label="Bold">{boldIcon}</ToggleGroupItem><ToggleGroupItem value="italic" aria-label="Italic">{italicIcon}</ToggleGroupItem><ToggleGroupItem value="underline" aria-label="Underline">{underlineIcon}</ToggleGroupItem></ToggleGroup>,
      "toggle-group-outline": ({ ToggleGroup, ToggleGroupItem }) => <ToggleGroup variant="outline" aria-label="View" defaultValue={["list"]}><ToggleGroupItem value="list">List</ToggleGroupItem><ToggleGroupItem value="board">Board</ToggleGroupItem><ToggleGroupItem value="calendar">Calendar</ToggleGroupItem></ToggleGroup>,
      "toggle-group-vertical": ({ ToggleGroup, ToggleGroupItem }) => <ToggleGroup orientation="vertical" aria-label="Density" defaultValue={["comfortable"]}><ToggleGroupItem value="comfortable">Comfortable</ToggleGroupItem><ToggleGroupItem value="compact">Compact</ToggleGroupItem></ToggleGroup>,
    },
  },
  "input-otp": {
    preview: ui => <OtpBasic ui={ui} />,
    examples: {
      "input-otp-basic": ui => <OtpBasic ui={ui} />,
      "input-otp-recovery": ({ InputOTP, Label }) => <div className="grid gap-2"><Label htmlFor="otp-recovery">Recovery code</Label><InputOTP id="otp-recovery" length={8} groups={[4, 4]} validationType="alphanumeric" normalizeValue={value => value.toUpperCase()} /></div>,
      "input-otp-error": ui => <OtpError ui={ui} />,
    },
  },  "input-group": {
    preview: ui => <InputGroupPrefix ui={ui} />,
    examples: {
      "input-group-text": ui => <InputGroupPrefix ui={ui} />,
      "input-group-buttons": ui => <InputGroupActions ui={ui} />,
      "input-group-textarea": ui => <InputGroupReply ui={ui} />,
      "input-group-invalid": ui => <InputGroupInvalid ui={ui} />,
    },
  },

  "navigation-menu": {
    preview: ui => <NavMenuBasic ui={ui} label="Products preview" />,
    examples: {
      "navigation-menu-basic": ui => <NavMenuBasic ui={ui} />,
      "navigation-menu-links": ({ NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink, navigationMenuTriggerClass }) => <NavigationMenu aria-label="Account"><NavigationMenuList>{["Overview", "Projects", "Settings"].map(page => <NavigationMenuItem key={page}><NavigationMenuLink href="#" onClick={preventNav} active={page === "Projects"} className={navigationMenuTriggerClass}>{page}</NavigationMenuLink></NavigationMenuItem>)}</NavigationMenuList></NavigationMenu>,
    },
  },
  popover: {
    preview: ({ Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription, Button }) => <Popover><PopoverTrigger render={<Button variant="outline">Share</Button>} /><PopoverContent><PopoverHeader><PopoverTitle>Share project</PopoverTitle><PopoverDescription>Anyone with the link can view it.</PopoverDescription></PopoverHeader></PopoverContent></Popover>,
    examples: {
      "popover-basic": ({ Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription, PopoverClose, Button, Input }) => <Popover><PopoverTrigger render={<Button variant="outline">Share</Button>} /><PopoverContent><PopoverHeader><PopoverTitle>Share project</PopoverTitle><PopoverDescription>Anyone with the link can view it.</PopoverDescription></PopoverHeader><div className="flex gap-2"><Input readOnly value="zuno.dev/p/redesign" aria-label="Project link" /><PopoverClose render={<Button>Done</Button>} /></div></PopoverContent></Popover>,
      "popover-placement": ({ Popover, PopoverTrigger, PopoverContent, Button }) => <div className="showcase-button-row">{(["top", "right", "bottom", "left"] as const).map(side => <Popover key={side}><PopoverTrigger render={<Button variant="outline">{side}</Button>} /><PopoverContent side={side} className="w-auto">Opens on the {side}.</PopoverContent></Popover>)}</div>,
      "popover-form": ({ Popover, PopoverTrigger, PopoverContent, PopoverClose, Button, Input, Label }) => <Popover><PopoverTrigger render={<Button variant="outline">Rename</Button>} /><PopoverContent align="start"><form onSubmit={event => event.preventDefault()} className="flex flex-col gap-3"><Label htmlFor="popover-project-name">Project name</Label><Input id="popover-project-name" defaultValue="Redesign 2026" /><div className="flex justify-end gap-2"><PopoverClose render={<Button variant="ghost" size="sm">Cancel</Button>} /><PopoverClose render={<Button size="sm" type="submit">Save</Button>} /></div></form></PopoverContent></Popover>,
    },
  },
  tooltip: {
    preview: ({ TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, Button }) => <TooltipProvider><Tooltip><TooltipTrigger render={<Button variant="outline">Save</Button>} /><TooltipContent>Save your changes (⌘S)</TooltipContent></Tooltip></TooltipProvider>,
    examples: {
      "tooltip-basic": ({ TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, Button }) => <TooltipProvider><Tooltip><TooltipTrigger render={<Button variant="outline">Save</Button>} /><TooltipContent>Save your changes (⌘S)</TooltipContent></Tooltip></TooltipProvider>,
      "tooltip-states": ({ TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, Button }) => <TooltipProvider><div className="showcase-button-row"><Tooltip><TooltipTrigger render={<Button>Publish</Button>} /><TooltipContent>Publish the project now</TooltipContent></Tooltip><Tooltip><TooltipTrigger render={<span tabIndex={0} className="inline-flex rounded-md" />}><Button disabled>Publish</Button></TooltipTrigger><TooltipContent>Fill in the required fields first</TooltipContent></Tooltip></div></TooltipProvider>,
    },
  },
  drawer: {
    preview: ui => <DrawerGoal ui={ui} />,
    examples: {
      "drawer-basic": ui => <DrawerGoal ui={ui} />,
      "drawer-scroll": ({ Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, Button }) => <Drawer><DrawerTrigger render={<Button variant="outline">Release notes</Button>} /><DrawerContent><DrawerHeader><DrawerTitle>Release notes</DrawerTitle></DrawerHeader>{releaseNotes.map(note => <p key={note} className="text-sm text-muted-foreground">{note}</p>)}</DrawerContent></Drawer>,
    },
  },
  sheet: {
    preview: ui => <SheetForm ui={ui} />,
    examples: {
      "sheet-form": ui => <SheetForm ui={ui} />,
      "sheet-sides": ({ Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, Button }) => <div className="showcase-button-row">{(["top", "right", "bottom", "left"] as const).map(side => <Sheet key={side} side={side}><SheetTrigger render={<Button variant="outline">{side}</Button>} /><SheetContent><SheetHeader><SheetTitle>From the {side}</SheetTitle><SheetDescription>Swipe toward the {side} edge, press Escape or use the close button.</SheetDescription></SheetHeader></SheetContent></Sheet>)}</div>,
    },
  },  sidebar: {
    preview: ui => <SidebarShell ui={ui} shortcut="b" />,
    examples: {
      "sidebar-basic": ui => <SidebarShell ui={ui} />,
      "sidebar-icon": ui => <SidebarShell ui={ui} collapsible="icon" defaultOpen={false} />,
      "sidebar-submenu": ui => <SidebarShell ui={ui} nested />,
    },
  },

  dialog: {
    preview: ({ Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, Button }) => <Dialog><DialogTrigger render={<Button>Edit profile</Button>} /><DialogContent><DialogHeader><DialogTitle>Edit profile</DialogTitle><DialogDescription>Change your display name. It is saved when you confirm.</DialogDescription></DialogHeader><DialogFooter><DialogClose render={<Button variant="outline">Cancel</Button>} /><DialogClose render={<Button>Save changes</Button>} /></DialogFooter></DialogContent></Dialog>,
    examples: {
      "dialog-basic": ({ Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, Button }) => <Dialog><DialogTrigger render={<Button>Edit profile</Button>} /><DialogContent><DialogHeader><DialogTitle>Edit profile</DialogTitle><DialogDescription>Change your display name. It is saved when you confirm.</DialogDescription></DialogHeader><DialogFooter><DialogClose render={<Button variant="outline">Cancel</Button>} /><DialogClose render={<Button>Save changes</Button>} /></DialogFooter></DialogContent></Dialog>,
      "dialog-select": ({ Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, Button, Select, SelectTrigger, SelectValue, SelectContent, SelectItem }) => <Dialog><DialogTrigger render={<Button>Move project</Button>} /><DialogContent><DialogHeader><DialogTitle>Move project</DialogTitle><DialogDescription>Choose the destination workspace.</DialogDescription></DialogHeader><div className="mt-4"><Select defaultValue="acme"><SelectTrigger aria-label="Workspace"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="acme">Acme Studio</SelectItem><SelectItem value="labs">Labs</SelectItem><SelectItem value="personal">Personal</SelectItem></SelectContent></Select></div><DialogFooter><DialogClose render={<Button variant="outline">Cancel</Button>} /><DialogClose render={<Button>Move</Button>} /></DialogFooter></DialogContent></Dialog>,
      "dialog-lg": ({ Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, Button }) => <Dialog><DialogTrigger render={<Button variant="outline">View terms</Button>} /><DialogContent size="lg"><DialogHeader><DialogTitle>Platform terms of service and privacy policy</DialogTitle><DialogDescription>A long title that wraps without running under the X. Wide panel (size=&quot;lg&quot;) for long content.</DialogDescription></DialogHeader><div className="mt-4 max-h-64 overflow-y-auto text-sm text-muted-foreground"><p>By continuing you agree to the processing of your data under the current policy. You can withdraw consent at any time from your account settings.</p><p className="mt-3">The service is provided "as is", without implied warranties. Read the full version before accepting.</p></div><DialogFooter><DialogClose render={<Button variant="outline">Cancel</Button>} /><DialogClose render={<Button>Accept</Button>} /></DialogFooter></DialogContent></Dialog>,
      "dialog-persistent": ({ Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, Button }) => <Dialog dismissible={false}><DialogTrigger render={<Button variant="outline">Set up workspace</Button>} /><DialogContent showClose={false}><DialogHeader><DialogTitle>Finish the setup</DialogTitle><DialogDescription>With dismissible=&quot;false&quot; outside clicks and Escape do not close it; you have to choose an action.</DialogDescription></DialogHeader><DialogFooter><DialogClose render={<Button variant="outline">Not now</Button>} /><DialogClose render={<Button>Continue</Button>} /></DialogFooter></DialogContent></Dialog>,
    },
  },
  "alert-dialog": {
    preview: ({ AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogClose, Button }) => <AlertDialog><AlertDialogTrigger render={<Button variant="destructive">Delete project</Button>} /><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete "Redesign 2026"?</AlertDialogTitle><AlertDialogDescription>Its files and members will be removed. This action cannot be undone.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogClose render={<Button variant="outline">Cancel</Button>} /><AlertDialogClose render={<Button variant="destructive">Delete</Button>} /></AlertDialogFooter></AlertDialogContent></AlertDialog>,
    examples: {
      "alert-dialog-basic": ({ AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogClose, Button }) => <AlertDialog><AlertDialogTrigger render={<Button variant="destructive">Delete project</Button>} /><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete "Redesign 2026"?</AlertDialogTitle><AlertDialogDescription>Its files and members will be removed. This action cannot be undone.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogClose render={<Button variant="outline">Cancel</Button>} /><AlertDialogClose render={<Button variant="destructive">Delete</Button>} /></AlertDialogFooter></AlertDialogContent></AlertDialog>,
    },
  },
  "dropdown-menu": {
    preview: ({ DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, Button }) => <DropdownMenu><DropdownMenuTrigger render={<Button variant="outline">Options</Button>} /><DropdownMenuContent><DropdownMenuLabel>Project</DropdownMenuLabel><DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>Duplicate</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem>Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu>,
    examples: {
      "dropdown-menu-filter": ({ DropdownMenuFilterProvider, DropdownMenu, DropdownMenuTrigger, Button, DropdownMenuContent, DropdownMenuInput, DropdownMenuEmpty, DropdownMenuList, DropdownMenuItem }) => (
        <DropdownMenuFilterProvider autoHighlight>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>Page actions</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuInput aria-label="Filter actions" placeholder="Find an action" />
              <DropdownMenuEmpty>No actions found</DropdownMenuEmpty>
              <DropdownMenuList>
                <DropdownMenuItem onClick={() => window.print()}>Print</DropdownMenuItem>
                <DropdownMenuItem onClick={() => window.scrollTo(0, 0)}>Scroll to top</DropdownMenuItem>
              </DropdownMenuList>
            </DropdownMenuContent>
          </DropdownMenu>
        </DropdownMenuFilterProvider>
      ),
      "dropdown-menu-basic": ({ DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, Button }) => <DropdownMenu><DropdownMenuTrigger render={<Button variant="outline">Options</Button>} /><DropdownMenuContent><DropdownMenuLabel>Project</DropdownMenuLabel><DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>Duplicate</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem>Delete</DropdownMenuItem></DropdownMenuContent></DropdownMenu>,
      "dropdown-menu-table": ({ DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, Button, Table, TableBody, TableRow, TableCell }) => <Table containerProps={{ className: "max-w-md" }}><TableBody>{["Redesign 2026", "Mobile app"].map(name => <TableRow key={name}><TableCell>{name}</TableCell><TableCell className="text-end"><DropdownMenu><DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={"Actions for " + name}>{moreIcon}</Button>} /><DropdownMenuContent align="end"><DropdownMenuItem>Open</DropdownMenuItem><DropdownMenuItem>Rename</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem>Archive</DropdownMenuItem></DropdownMenuContent></DropdownMenu></TableCell></TableRow>)}</TableBody></Table>,
    },
  },
  select: {
    preview: ({ Select, SelectTrigger, SelectValue, SelectContent, SelectItem }) => <Select defaultValue="acme"><SelectTrigger aria-label="Workspace" className="w-56"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="acme">Acme Studio</SelectItem><SelectItem value="labs">Labs</SelectItem><SelectItem value="personal">Personal</SelectItem></SelectContent></Select>,
    examples: {
      "select-filter": ({ SelectFilterProvider, Select, SelectTrigger, SelectValue, SelectContent, SelectInput, SelectEmpty, SelectList, SelectItem }) => (
        <SelectFilterProvider autoHighlight>
          <Select defaultValue="Berlin">
            <SelectTrigger className="w-56" aria-label="City"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectInput aria-label="Filter cities" placeholder="Find a city" />
              <SelectEmpty>No cities found</SelectEmpty>
              <SelectList aria-label="Cities">
                {["Berlin", "Boston", "London"].map(city => <SelectItem value={city} key={city}>{city}</SelectItem>)}
              </SelectList>
            </SelectContent>
          </Select>
        </SelectFilterProvider>
      ),
      "select-basic": ({ Select, SelectTrigger, SelectValue, SelectContent, SelectItem }) => <Select defaultValue="acme"><SelectTrigger aria-label="Workspace" className="w-56"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="acme">Acme Studio</SelectItem><SelectItem value="labs">Labs</SelectItem><SelectItem value="personal">Personal</SelectItem></SelectContent></Select>,
      "select-groups": ({ Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectGroupLabel, SelectSeparator }) => <Select defaultValue="react"><SelectTrigger aria-label="Framework" className="w-56"><SelectValue placeholder="Choose a framework" /></SelectTrigger><SelectContent><SelectGroup><SelectGroupLabel>Frontend</SelectGroupLabel><SelectItem value="react">React</SelectItem><SelectItem value="vue">Vue</SelectItem></SelectGroup><SelectSeparator /><SelectGroup><SelectGroupLabel>Meta-frameworks</SelectGroupLabel><SelectItem value="next">Next.js</SelectItem></SelectGroup></SelectContent></Select>,
    },
  },
  toast: {
    preview: ui => <ToastExample ui={ui} label="Notifications preview" />,
    examples: {
      "toast-basic": ui => <ToastExample ui={ui} />,
    },
  },
}

export const catalog: CatalogEntry[] = meta.map(entry => ({
  ...entry,
  preview: renderers[entry.name].preview,
  examples: entry.examples.map(example => ({ ...example, render: renderers[entry.name].examples[example.id] })),
}))
export const catalogByName: Record<string, CatalogEntry> = Object.fromEntries(catalog.map(entry => [entry.name, entry]))
export const examples = catalog.flatMap(entry => entry.examples.map(example => ({ ...example, component: entry.name })))
