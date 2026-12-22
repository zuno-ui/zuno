import { AppShell } from "@/components/app-shell"
import { Badge } from "@/components/ui/badge"

export function Workspace() {
  return (
    <AppShell brand="Studio North" actions={<Badge variant="secondary">Pro plan</Badge>}
      current="#app-shell" links={[
        { label: "Workspace", href: "#app-shell" },
        { label: "Overview", href: "#dashboard-overview" },
      ]}>
      <h3 className="font-semibold">Website launch</h3>
      <p className="mt-2 text-sm text-muted-foreground">Three pages are ready for review.</p>
      <a href="#dashboard-overview" className="mt-4 inline-block text-sm font-medium underline underline-offset-4">
        View activity
      </a>
    </AppShell>
  )
}
