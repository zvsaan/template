import type { ReactNode } from "react"
import { Inbox } from "lucide-react"

import { cn } from "@/lib/cn"

export function Spinner({ size = "md", className }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const s = { sm: "size-4 border-2", md: "size-6 border-[3px]", lg: "size-10 border-4" }[size]
  return (
    <span
      role="status"
      aria-label="Memuat"
      className={cn("inline-block animate-spin rounded-full border-primary-200 border-t-primary-500", s, className)}
    />
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-surface-2", className)} />
}

export interface EmptyStateProps {
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({ icon = <Inbox />, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-[var(--radius-card)] dot-grid px-6 py-14 text-center",
        className,
      )}
    >
      <span className="mb-4 inline-flex size-16 items-center justify-center rounded-3xl bg-primary-100 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300 [&>svg]:size-7">
        {icon}
      </span>
      <p className="text-base font-bold">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-fg-3">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
