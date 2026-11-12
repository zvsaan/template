"use client"

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react"

import { cn } from "@/lib/cn"

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: ReactNode
  description?: ReactNode
  size?: "sm" | "md"
  tone?: "primary" | "success" | "accent"
}

const tones = {
  primary: "peer-checked:bg-primary-500",
  success: "peer-checked:bg-success-500",
  accent: "peer-checked:bg-accent-400",
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, description, size = "md", tone = "primary", className, id, ...rest },
  ref,
) {
  const autoId = useId()
  const swId = id ?? autoId
  const md = size === "md"
  return (
    <label
      htmlFor={swId}
      className={cn(
        "inline-flex items-center gap-3 cursor-pointer select-none",
        rest.disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <span className="relative inline-flex shrink-0">
        <input ref={ref} id={swId} type="checkbox" role="switch" className="peer sr-only" {...rest} />
        <span
          className={cn(
            "rounded-full bg-line-strong transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-primary-500/25",
            md ? "h-7 w-12" : "h-5 w-9",
            tones[tone],
          )}
        />
        <span
          className={cn(
            "absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow transition-transform",
            md ? "left-1 size-5 peer-checked:translate-x-5" : "left-0.5 size-4 peer-checked:translate-x-4",
          )}
        />
      </span>
      {(label || description) && (
        <span className="flex flex-col">
          {label && <span className="text-sm font-medium text-fg">{label}</span>}
          {description && <span className="text-xs text-fg-3">{description}</span>}
        </span>
      )}
    </label>
  )
})
