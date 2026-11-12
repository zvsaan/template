"use client"

import { cn } from "@/lib/cn"
import { Checkbox } from "../input"

export interface Task {
  id: string | number
  title: string
  time?: string
  done?: boolean
}

export interface TaskListProps {
  tasks: Task[]
  onToggle?: (id: Task["id"]) => void
  className?: string
}

/** Daftar tugas hari ini seperti "Today Task (3)" di referensi. */
export function TaskList({ tasks, onToggle, className }: TaskListProps) {
  return (
    <ul className={cn("flex flex-col gap-2", className)}>
      {tasks.map((t) => (
        <li
          key={t.id}
          className={cn(
            "flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 transition-colors hover:border-primary-300",
            t.done && "opacity-60",
          )}
        >
          <Checkbox
            checked={!!t.done}
            onChange={() => onToggle?.(t.id)}
            label={<span className={cn(t.done && "line-through")}>{t.title}</span>}
          />
          {t.time && <span className="shrink-0 text-xs font-semibold text-fg-3">{t.time}</span>}
        </li>
      ))}
    </ul>
  )
}
