import type { ReactNode } from "react"
import { StatCard, StatCardLabel, StatCardValue, StatCardFooter } from "@/components/stat-card"
import { Timeline, TimelineItem, TimelineHeader, TimelineTime, TimelineTitle } from "@/components/timeline"
import { Empty, EmptyDescription } from "@/components/ui/empty"

export type DashboardOverviewProps = {
  title: string
  period: string
  metrics: readonly { label: string; value: string; change?: string }[]
  events: readonly { id: string; title: string; dateTime: string; time: string }[]
  activityLabel?: string
  emptyMetrics?: ReactNode
  emptyActivity?: ReactNode
}

export function DashboardOverview({
  title, period, metrics, events, activityLabel = "Recent activity",
  emptyMetrics = "No metrics for this period.", emptyActivity = "No activity for this period.",
}: DashboardOverviewProps) {
  return (
    <section className="@container grid min-w-0 gap-5 wrap-anywhere text-foreground">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <span className="text-sm text-muted-foreground">{period}</span>
      </div>
      {metrics.length ? (
        <div className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @xl:grid-cols-3">
          {metrics.map(metric => (
            <StatCard key={metric.label}>
              <StatCardLabel>{metric.label}</StatCardLabel>
              <StatCardValue>{metric.value}</StatCardValue>
              {metric.change && <StatCardFooter>{metric.change}</StatCardFooter>}
            </StatCard>
          ))}
        </div>
      ) : <Empty><EmptyDescription>{emptyMetrics}</EmptyDescription></Empty>}
      <h3 className="font-medium">{activityLabel}</h3>
      {events.length ? (
        <Timeline>
          {events.map(event => (
            <TimelineItem key={event.id}>
              <TimelineHeader>
                <TimelineTitle>{event.title}</TimelineTitle>
                <TimelineTime dateTime={event.dateTime}>{event.time}</TimelineTime>
              </TimelineHeader>
            </TimelineItem>
          ))}
        </Timeline>
      ) : <Empty><EmptyDescription>{emptyActivity}</EmptyDescription></Empty>}
    </section>
  )
}
