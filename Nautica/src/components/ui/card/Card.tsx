import type { HTMLAttributes, ReactNode } from "react"

import { cn } from "@/lib/cn"

export type CardVariant = "default" | "flat" | "tinted" | "primary" | "accent" | "outline" | "dark"
export type CardPadding = "none" | "sm" | "md" | "lg"

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  padding?: CardPadding
  hoverable?: boolean
}

const variants: Record<CardVariant, string> = {
  default: "card-base",
  flat: "bg-surface border border-line rounded-[var(--radius-card)]",
  tinted: "bg-surface-2 rounded-[var(--radius-card)]",
  primary: "bg-brand-gradient text-white rounded-[var(--radius-card)] shadow-[0_20px_50px_-16px_rgb(59_108_255/0.8)]",
  accent:
    "bg-gradient-to-br from-accent-400 to-info-500 text-white rounded-[var(--radius-card)] shadow-[0_20px_50px_-16px_rgb(34_200_255/0.7)]",
  outline: "border-2 border-dashed border-line-strong rounded-[var(--radius-card)]",
  dark: "bg-fg text-canvas rounded-[var(--radius-card)] shadow-pop",
}
const paddings: Record<CardPadding, string> = { none: "", sm: "p-4", md: "p-5", lg: "p-7" }

export function Card({ variant = "default", padding = "md", hoverable, className, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        variants[variant],
        paddings[padding],
        hoverable && "transition-all duration-300 hover:-translate-y-1 hover:shadow-card",
        className,
      )}
      {...rest}
    />
  )
}

export interface CardHeaderProps {
  title: ReactNode
  subtitle?: ReactNode
  action?: ReactNode
  className?: string
}

export function CardHeader({ title, subtitle, action, className }: CardHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between gap-4 mb-4", className)}>
      <div>
        <h3 className="text-base font-bold leading-tight">{title}</h3>
        {subtitle && <p className="text-xs text-fg-3 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
