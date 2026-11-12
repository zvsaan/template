"use client"

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/cn"

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode
  description?: ReactNode
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, className, id, ...rest },
  ref,
) {
  const autoId = useId()
  const cbId = id ?? autoId
  return (
    <label
      htmlFor={cbId}
      className={cn(
        "group inline-flex items-start gap-3 cursor-pointer select-none",
        rest.disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <span className="relative mt-0.5 inline-flex size-5 shrink-0">
        <input ref={ref} id={cbId} type="checkbox" className="peer sr-only" {...rest} />
        <span className="size-5 rounded-md border-2 border-line-strong bg-surface transition-colors peer-checked:bg-primary-500 peer-checked:border-primary-500 peer-focus-visible:ring-4 peer-focus-visible:ring-primary-500/25 group-hover:border-primary-400" />
        <Check
          className="absolute inset-0 m-auto size-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100"
          strokeWidth={3}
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
