"use client"

import type { ReactNode } from "react"
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react"

import { cn } from "@/lib/cn"

export type AlertTone = "info" | "success" | "warning" | "danger"

export interface AlertProps {
  tone?: AlertTone
  title?: ReactNode
  children?: ReactNode
  onClose?: () => void
  /** `banner` = latar penuh berwarna. */
  variant?: "soft" | "banner"
  className?: string
}

const icons: Record<AlertTone, ReactNode> = {
  info: <Info />,
  success: <CheckCircle2 />,
  warning: <AlertTriangle />,
  danger: <XCircle />,
}
const soft: Record<AlertTone, string> = {
  info: "bg-info-100 text-info-600 dark:bg-info-500/10",
  success: "bg-success-100 text-success-600 dark:bg-success-500/10",
  warning: "bg-warning-100 text-warning-600 dark:bg-warning-500/10",
  danger: "bg-danger-100 text-danger-600 dark:bg-danger-500/10",
}
const banner: Record<AlertTone, string> = {
  info: "bg-info-500 text-white",
  success: "bg-success-500 text-white",
  warning: "bg-warning-500 text-fg",
  danger: "bg-danger-500 text-white",
}

export function Alert({ tone = "info", title, children, onClose, variant = "soft", className }: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-2xl p-4 text-sm",
        variant === "banner" ? banner[tone] : soft[tone],
        className,
      )}
    >
      <span className="mt-0.5 shrink-0 [&>svg]:size-5">{icons[tone]}</span>
      <div className="flex-1 min-w-0">
        {title && <p className="font-bold">{title}</p>}
        {children && <div className={cn("mt-0.5", variant === "soft" && "text-fg-2")}>{children}</div>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Tutup"
          className="rounded-full p-1 opacity-70 hover:opacity-100 hover:bg-black/5"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}
