"use client"

import { forwardRef, type ButtonHTMLAttributes } from "react"

import { cn } from "@/lib/cn"

export type IconButtonVariant = "soft" | "outline" | "ghost" | "primary" | "surface"
export type IconButtonSize = "sm" | "md" | "lg"

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant
  size?: IconButtonSize
  /** Titik notifikasi kecil di pojok. */
  dot?: boolean
  "aria-label": string
}

const variants: Record<IconButtonVariant, string> = {
  soft: "bg-primary-100 text-primary-700 hover:bg-primary-200 dark:bg-primary-500/15 dark:text-primary-300",
  outline: "border border-line-strong text-fg-2 hover:text-fg hover:bg-surface-2",
  ghost: "text-fg-2 hover:bg-surface-2 hover:text-fg",
  primary: "bg-primary-500 text-white hover:bg-primary-600",
  surface: "bg-surface text-fg-2 shadow-soft hover:text-primary-600 hover:shadow-card",
}
const sizes: Record<IconButtonSize, string> = {
  sm: "size-8 [&>svg]:size-4",
  md: "size-10 [&>svg]:size-[18px]",
  lg: "size-12 [&>svg]:size-5",
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = "ghost", size = "md", dot, className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full transition-colors focus-ring",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
      {dot && <span className="absolute top-2 right-2 size-2 rounded-full bg-accent-500 ring-2 ring-surface" />}
    </button>
  )
})
