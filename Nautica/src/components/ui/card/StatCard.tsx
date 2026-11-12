import type { ReactNode } from "react"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/cn"
import { Card } from "./Card"

export type StatTone = "primary" | "accent" | "success" | "warning" | "danger" | "info"

export interface StatCardProps {
  label: string
  value: ReactNode
  /** Persentase perubahan; positif = naik. */
  delta?: number
  deltaLabel?: string
  icon?: ReactNode
  tone?: StatTone
  /** `filled` = kartu gradien penuh. */
  variant?: "default" | "filled"
  /** Elemen tambahan di bawah (mis. sparkline). */
  footer?: ReactNode
  className?: string
}

const iconTone: Record<StatTone, string> = {
  primary: "bg-brand-gradient text-white shadow-[0_10px_24px_-8px_rgb(59_108_255/0.8)]",
  accent: "bg-gradient-to-br from-accent-400 to-info-500 text-white shadow-[0_10px_24px_-8px_rgb(34_200_255/0.8)]",
  success: "bg-gradient-to-br from-success-500 to-success-600 text-white shadow-[0_10px_24px_-8px_rgb(16_185_129/0.8)]",
  warning: "bg-gradient-to-br from-warning-500 to-warning-600 text-white shadow-[0_10px_24px_-8px_rgb(245_158_11/0.8)]",
  danger: "bg-gradient-to-br from-danger-500 to-pink-500 text-white shadow-[0_10px_24px_-8px_rgb(244_63_94/0.8)]",
  info: "bg-gradient-to-br from-info-500 to-primary-500 text-white shadow-[0_10px_24px_-8px_rgb(14_165_233/0.8)]",
}
const filledTone: Record<StatTone, string> = {
  primary: "bg-brand-gradient",
  accent: "bg-gradient-to-br from-accent-400 to-info-500",
  success: "bg-gradient-to-br from-success-500 to-success-600",
  warning: "bg-gradient-to-br from-warning-500 to-warning-600",
  danger: "bg-gradient-to-br from-danger-500 to-pink-500",
  info: "bg-gradient-to-br from-info-500 to-primary-500",
}

/** Kartu metrik modern: ikon gradien, nilai besar, badge delta pill. */
export function StatCard({
  label,
  value,
  delta,
  deltaLabel = "vs bulan lalu",
  icon,
  tone = "primary",
  variant = "default",
  footer,
  className,
}: StatCardProps) {
  const filled = variant === "filled"
  const up = (delta ?? 0) >= 0
  return (
    <Card
      padding="lg"
      hoverable
      className={cn("relative overflow-hidden", filled && cn("text-white", filledTone[tone]), className)}
    >
      {filled && (
        <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/15 blur-2xl" />
      )}
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={cn("text-[13px] font-semibold", filled ? "text-white/80" : "text-fg-3")}>{label}</p>
          <p className="mt-2 text-[30px] font-extrabold leading-none tracking-tight">{value}</p>
        </div>
        {icon && (
          <span
            className={cn(
              "inline-flex size-12 shrink-0 items-center justify-center rounded-2xl [&>svg]:size-[22px]",
              filled ? "bg-white/20" : iconTone[tone],
            )}
          >
            {icon}
          </span>
        )}
      </div>
      {delta !== undefined && (
        <div className="relative mt-4 flex items-center gap-2 text-xs">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-1 font-bold",
              filled
                ? "bg-white/20 text-white"
                : up
                  ? "bg-success-50 text-success-600 dark:bg-success-500/15"
                  : "bg-danger-50 text-danger-600 dark:bg-danger-500/15",
            )}
          >
            {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
            {Math.abs(delta)}%
          </span>
          <span className={filled ? "text-white/70" : "text-fg-3"}>{deltaLabel}</span>
        </div>
      )}
      {footer && <div className="relative mt-4">{footer}</div>}
    </Card>
  )
}
