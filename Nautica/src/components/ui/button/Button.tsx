"use client"

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/cn"

export type ButtonVariant = "primary" | "accent" | "soft" | "outline" | "ghost" | "danger" | "success" | "dark"
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl"
export type ButtonShape = "pill" | "rounded" | "square"

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: ButtonShape
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-gradient text-white hover:brightness-110 shadow-[0_12px_28px_-10px_rgb(59_108_255/0.9)] active:translate-y-px",
  accent:
    "bg-gradient-to-r from-accent-400 to-info-500 text-white hover:brightness-110 shadow-[0_12px_28px_-10px_rgb(34_200_255/0.8)] active:translate-y-px",
  soft: "bg-primary-100 text-primary-700 hover:bg-primary-200 dark:bg-primary-500/15 dark:text-primary-300 dark:hover:bg-primary-500/25",
  outline: "border border-line-strong bg-surface text-fg hover:border-primary-400 hover:text-primary-600",
  ghost: "text-fg-2 hover:bg-surface-2 hover:text-fg",
  danger: "bg-danger-500 text-white hover:bg-danger-600",
  success: "bg-success-500 text-white hover:bg-success-600",
  dark: "bg-fg text-canvas hover:opacity-90",
}

const sizes: Record<ButtonSize, string> = {
  xs: "h-8 px-3 text-xs gap-1.5",
  sm: "h-9 px-4 text-sm gap-2",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2.5",
  xl: "h-14 px-8 text-base gap-3",
}

const shapes: Record<ButtonShape, string> = {
  pill: "rounded-full",
  rounded: "rounded-lg",
  square: "rounded-md",
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    shape = "pill",
    isLoading,
    leftIcon,
    rightIcon,
    fullWidth,
    className,
    children,
    disabled,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex items-center justify-center font-semibold whitespace-nowrap transition-all duration-150 focus-ring select-none",
        "disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        shapes[shape],
        fullWidth && "w-full",
        className,
      )}
      {...rest}
    >
      {isLoading ? <Loader2 className="size-4 animate-spin" /> : leftIcon}
      {children}
      {!isLoading && rightIcon}
    </button>
  )
})
