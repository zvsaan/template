import React from "react"
import type { LucideIcon } from "lucide-react"

const TONE = {
  blue: "bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 border-accent-100 dark:border-accent-900/30",
  emerald: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30",
  amber: "bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/30",
  rose: "bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900/30",
  violet: "bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 border-violet-100 dark:border-violet-900/30",
} as const

export interface StatCardProps {
  icon: LucideIcon
  label: string
  value: React.ReactNode
  caption?: string
  tone?: keyof typeof TONE
}

/** Kartu statistik ringkas di atas tabel daftar. */
export function StatCard({ icon: Icon, label, value, caption, tone = "blue" }: StatCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 p-3.5 shadow-2xs dark:border-line dark:bg-surface">
      <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border ${TONE[tone]}`}>
        <Icon className="h-4.5 w-4.5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-500 dark:text-fg-muted">{label}</p>
        <p className="mt-0.5 truncate text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-fg sm:text-xl">{value}</p>
        {caption && <p className="mt-0.5 text-[11px] text-slate-400 dark:text-fg-muted">{caption}</p>}
      </div>
    </div>
  )
}

/** Grid empat kolom untuk StatCard. */
export function StatGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">{children}</div>
}
