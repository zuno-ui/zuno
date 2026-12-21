---
"zunoui": patch
---

The registry now targets @base-ui/react 1.10.0. Upgrade Base UI before running update on existing projects. Review local edits with diff, especially the shared input styles used by PasswordInput and Autocomplete.

NumberInput, TagInput, AsyncCombobox, Autocomplete, Listbox, ContextMenu, PreviewCard, Toolbar, Menubar and Meter are now stable in ZUNO. The underlying Base UI Listbox remains in preview.

Select and DropdownMenu support optional search fields. PasswordInput uses the Base UI password field and masks passwords on submit.

Combobox and Autocomplete now keep hidden background controls out of the tab order while suggestions are open. Both entries install the shared combobox-focus.ts helper. AsyncCombobox inherits the fix from Combobox.

Suggestions now appear in a named region. Set `suggestionsLabel` on ComboboxContent or AutocompleteContent, or `messages.suggestions` on AsyncCombobox, to translate its name.

Button keeps its name while loading. Calendar, DatePicker, UserMenu and CopyButton include visible text in their accessible names. Stepper improves contrast for upcoming steps, and NavigationMenu keeps its keyboard focus guards accessible.

Use `regionLabel` to translate the popup landmark on SelectContent, DropdownMenuContent, ContextMenuContent, MenubarContent, UserMenuContent, PreviewCardContent and TooltipContent.

ComparisonTable explicitly associates values with their headers and keeps the caption visible while scrolling. NumberInput and TagInput use decorative icons inside named buttons. The toast close button is accessible before it receives keyboard focus.

Modal dialogs and context menus prevent focus on hidden background controls. ZUNO overlays install portal-focus.ts to handle Base UI focus guards. Update the shared helper together with the components that use it. Calendar keeps the navigation buttons clear of the month caption. Listbox and labeled shortcut keys use SVG icons.
