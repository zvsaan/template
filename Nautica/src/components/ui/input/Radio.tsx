"use client"

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react"

import { cn } from "@/lib/cn"

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode
  description?: ReactNode
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, description, className, id, ...rest },
  ref,
) {
  const autoId = useId()
  const rId = id ?? autoId
  return (
    <label
      htmlFor={rId}
      className={cn(
        "group inline-flex items-start gap-3 cursor-pointer select-none",
        rest.disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      <span className="relative mt-0.5 inline-flex size-5 shrink-0 items-center justify-center">
        <input ref={ref} id={rId} type="radio" className="peer sr-only" {...rest} />
        <span className="size-5 rounded-full border-2 border-line-strong bg-surface transition-colors peer-checked:border-primary-500 peer-focus-visible:ring-4 peer-focus-visible:ring-primary-500/25 group-hover:border-primary-400" />
        <span className="absolute size-2.5 rounded-full bg-primary-500 scale-0 transition-transform peer-checked:scale-100" />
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

export interface RadioGroupProps {
  name: string
  value?: string
  onChange?: (v: string) => void
  options: { value: string; label: ReactNode; description?: ReactNode; disabled?: boolean }[]
  /** `cards` = tiap opsi jadi kartu pilihan. */
  variant?: "list" | "cards"
  className?: string
}

export function RadioGroup({ name, value, onChange, options, variant = "list", className }: RadioGroupProps) {
  return (
    <div className={cn(variant === "cards" ? "grid gap-3 sm:grid-cols-2" : "flex flex-col gap-3", className)}>
      {options.map((o) => {
        const active = value === o.value
        return (
          <Radio
            key={o.value}
            name={name}
            value={o.value}
            checked={active}
            disabled={o.disabled}
            onChange={() => onChange?.(o.value)}
            label={o.label}
            description={o.description}
            className={cn(
              variant === "cards" &&
                cn(
                  "rounded-2xl border p-4 transition-colors",
                  active
                    ? "border-primary-500 bg-primary-50 dark:bg-primary-500/10"
                    : "border-line hover:border-primary-300",
                ),
            )}
          />
        )
      })}
    </div>
  )
}
