"use client"

import type { HTMLAttributes, ReactNode } from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/cn"

export type BadgeTone = "primary" | "accent" | "success" | "warning" | "danger" | "info" | "violet" | "pink" | "neutral"
export type BadgeVariant = "soft" | "solid" | "outline" | "gradient"
export type BadgeSize = "sm" | "md" | "lg"

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  variant?: BadgeVariant
  size?: BadgeSize
  /** Titik status di kiri. */
  dot?: boolean
  /** Titik berdenyut (mis. "Live"). */
  pulse?: boolean
  icon?: ReactNode
  iconRight?: ReactNode
  /** Tombol × — badge bisa dihapus. */
  onRemove?: () => void
  /** Bentuk kotak (default pill). */
  square?: boolean
}

const soft: Record<BadgeTone, string> = {
  primary: "bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300",
  accent: "bg-accent-50 text-accent-600 dark:bg-accent-500/15 dark:text-accent-300",
  success: "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500",
  warning: "bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-500",
  danger: "bg-danger-50 text-danger-600 dark:bg-danger-500/15 dark:text-danger-500",
  info: "bg-info-50 text-info-600 dark:bg-info-500/15 dark:text-info-500",
  violet: "bg-violet-100 text-violet-500 dark:bg-violet-500/15",
  pink: "bg-pink-100 text-pink-500 dark:bg-pink-500/15",
  neutral: "bg-surface-2 text-fg-2",
}
const solid: Record<BadgeTone, string> = {
  primary: "bg-primary-500 text-white",
  accent: "bg-accent-400 text-white",
  success: "bg-success-500 text-white",
  warning: "bg-warning-500 text-white",
  danger: "bg-danger-500 text-white",
  info: "bg-info-500 text-white",
  violet: "bg-violet-500 text-white",
  pink: "bg-pink-500 text-white",
  neutral: "bg-fg text-canvas",
}
const outline: Record<BadgeTone, string> = {
  primary: "border-primary-300 text-primary-600",
  accent: "border-accent-300 text-accent-600",
  success: "border-success-500/50 text-success-600",
  warning: "border-warning-500/60 text-warning-600",
  danger: "border-danger-500/50 text-danger-600",
  info: "border-info-500/50 text-info-600",
  violet: "border-violet-500/50 text-violet-500",
  pink: "border-pink-500/50 text-pink-500",
  neutral: "border-line-strong text-fg-2",
}
const gradient: Record<BadgeTone, string> = {
  primary: "bg-brand-gradient text-white",
  accent: "bg-gradient-to-r from-accent-400 to-info-500 text-white",
  success: "bg-gradient-to-r from-success-500 to-success-600 text-white",
  warning: "bg-gradient-to-r from-warning-500 to-warning-600 text-white",
  danger: "bg-gradient-to-r from-danger-500 to-pink-500 text-white",
  info: "bg-gradient-to-r from-info-500 to-primary-500 text-white",
  violet: "bg-gradient-to-r from-violet-500 to-pink-500 text-white",
  pink: "bg-gradient-to-r from-pink-500 to-danger-500 text-white",
  neutral: "bg-gradient-to-r from-fg-2 to-fg text-canvas",
}
const dots: Record<BadgeTone, string> = {
  primary: "bg-primary-500",
  accent: "bg-accent-500",
  success: "bg-success-500",
  warning: "bg-warning-500",
  danger: "bg-danger-500",
  info: "bg-info-500",
  violet: "bg-violet-500",
  pink: "bg-pink-500",
  neutral: "bg-fg-3",
}
const sizeCls: Record<BadgeSize, string> = {
  sm: "h-5 px-2 text-[11px] gap-1 [&_svg]:size-3",
  md: "h-6 px-2.5 text-xs gap-1.5 [&_svg]:size-3.5",
  lg: "h-7 px-3 text-sm gap-1.5 [&_svg]:size-4",
}

export function Badge({
  tone = "primary",
  variant = "soft",
  size = "md",
  dot,
  pulse,
  icon,
  iconRight,
  onRemove,
  square,
  className,
  children,
  ...rest
}: BadgeProps) {
  const look =
    variant === "solid"
      ? solid[tone]
      : variant === "outline"
        ? cn("border bg-transparent", outline[tone])
        : variant === "gradient"
          ? gradient[tone]
          : soft[tone]
  const onColor = variant === "solid" || variant === "gradient"
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold whitespace-nowrap",
        square ? "rounded-md" : "rounded-full",
        sizeCls[size],
        look,
        className,
      )}
      {...rest}
    >
      {(dot || pulse) && (
        <span className="relative flex size-1.5">
          {pulse && (
            <span
              className={cn(
                "absolute inline-flex size-full animate-ping rounded-full opacity-75",
                onColor ? "bg-white" : dots[tone],
              )}
            />
          )}
          <span className={cn("relative inline-flex size-1.5 rounded-full", onColor ? "bg-white/90" : dots[tone])} />
        </span>
      )}
      {icon}
      {children}
      {iconRight}
      {onRemove && (
        <button
          type="button"
          aria-label="Hapus"
          onClick={onRemove}
          className={cn(
            "-mr-1 ml-0.5 rounded-full p-0.5 transition-colors",
            onColor ? "hover:bg-white/25" : "hover:bg-black/10 dark:hover:bg-white/10",
          )}
        >
          <X />
        </button>
      )}
    </span>
  )
}

/** Badge angka kecil untuk notifikasi (99+). */
export function CountBadge({
  count,
  max = 99,
  tone = "danger",
  className,
}: {
  count: number
  max?: number
  tone?: BadgeTone
  className?: string
}) {
  if (count <= 0) return null
  return (
    <span
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ring-2 ring-surface",
        solid[tone],
        className,
      )}
    >
      {count > max ? `${max}+` : count}
    </span>
  )
}
