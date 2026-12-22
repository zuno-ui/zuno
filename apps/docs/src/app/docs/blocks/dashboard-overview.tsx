"use client"

import { useState } from "react"
import { DashboardOverview } from "@/components/dashboard-overview"
import { Toggle } from "@/components/ui/toggle"

const metrics = [
  { label: "Page views", value: "12,480", change: "+8% this week" },
  { label: "Signups", value: "624", change: "+12% this week" },
  { label: "Conversion", value: "5.0%", change: "+0.2 points" },
]
const events = [
  { id: "1", title: "Ari published the pricing page", dateTime: "2026-12-18T14:30:00Z", time: "Dec 18, 14:30" },
  { id: "2", title: "Noa updated the homepage", dateTime: "2026-12-17T09:12:00Z", time: "Dec 17, 09:12" },
]

export function Overview() {
  const [empty, setEmpty] = useState(false)
  return (
    <div className="grid gap-5 p-5">
      <DashboardOverview title="Website launch" period="Dec 14–20, 2026"
        metrics={empty ? [] : metrics} events={empty ? [] : events} />
      <Toggle variant="outline" className="justify-self-start" pressed={empty} onPressedChange={setEmpty}>
        Show empty state
      </Toggle>
    </div>
  )
}
