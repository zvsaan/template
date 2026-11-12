import type { ReactNode } from "react"

import { cn } from "@/lib/cn"

export type TimelineTone = "primary" | "accent" | "success" | "warning" | "danger" | "info" | "neutral"
const dot: Record<TimelineTone, string> = {
  primary: "bg-primary-500",
  accent: "bg-accent-400",
  success: "bg-success-500",
  warning: "bg-warning-500",
  danger: "bg-danger-500",
  info: "bg-info-500",
  neutral: "bg-fg-3",
}

export interface TimelineItem {
  title: ReactNode
  description?: ReactNode
  time?: string
  tone?: TimelineTone
  icon?: ReactNode
  badge?: ReactNode
}

export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <ol className={cn("relative flex flex-col gap-6 border-l-2 border-line pl-6", className)}>
      {items.map((it, i) => (
        <li key={i} className="relative">
          <span
            className={cn(
              "absolute -left-[31px] top-0.5 inline-flex size-4 items-center justify-center rounded-full ring-4 ring-surface [&>svg]:size-2.5 [&>svg]:text-white",
              dot[it.tone ?? "primary"],
            )}
          >
            {it.icon}
          </span>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold">
                {it.title}
                {it.badge}
              </p>
              {it.description && <p className="mt-0.5 text-xs text-fg-3">{it.description}</p>}
            </div>
            {it.time && <span className="shrink-0 text-xs font-semibold text-fg-3">{it.time}</span>}
          </div>
        </li>
      ))}
    </ol>
  )
}
