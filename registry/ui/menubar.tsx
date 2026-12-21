"use client"

import { Menubar as BaseMenubar } from "@base-ui/react/menubar"
import { Menu } from "@base-ui/react/menu"
import { cn } from "@/lib/utils"

export {
  DropdownMenu as MenubarMenu,
  DropdownMenuContent as MenubarContent,
  DropdownMenuItem as MenubarItem,
  DropdownMenuSeparator as MenubarSeparator,
} from "@/components/ui/dropdown-menu"

export function Menubar({ className, ...props }: Omit<BaseMenubar.Props, "className"> & { className?: string }) {
  return <BaseMenubar className={cn("inline-flex max-w-full flex-wrap items-center wrap-anywhere gap-1 rounded-lg border border-border bg-background p-1 text-foreground data-[orientation=vertical]:flex-col", className)} {...props} />
}

export function MenubarTrigger({ className, ...props }: Omit<Menu.Trigger.Props, "className"> & { className?: string }) {
  return <Menu.Trigger className={cn("rounded-md px-3 py-2 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring data-popup-open:bg-accent data-popup-open:text-accent-foreground disabled:opacity-50", className)} {...props} />
}
