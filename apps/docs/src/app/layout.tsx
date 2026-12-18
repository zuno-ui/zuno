import type { Metadata } from "next"
import type { ReactNode } from "react"
import { SiteShell } from "@/components/site-shell"
import "@fontsource/poppins/latin-500.css"
import "@fontsource/poppins/latin-600.css"
import "./globals.css"
import { themeScript } from "@zuno/showcase/theme-script"
import { presetScript, presetStyles } from "@/lib/presets"

export const metadata: Metadata = {
  title: { default: "Zuno UI — Open-source React components", template: "%s · Zuno UI" },
  description: "Copy accessible React components into your project and customize them with TypeScript, Base UI and Tailwind CSS. Explore live examples and build your own theme.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><style dangerouslySetInnerHTML={{ __html: presetStyles }} /><script dangerouslySetInnerHTML={{ __html: presetScript }} /><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body><SiteShell>{children}</SiteShell></body></html>
}
