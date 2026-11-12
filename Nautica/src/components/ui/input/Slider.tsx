"use client"

import { useId } from "react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"

export interface SliderProps extends Omit<FieldProps, "children" | "htmlFor"> {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  step?: number
  showValue?: boolean
  /** Format tampilan nilai, mis. (v) => `${v}%`. */
  format?: (v: number) => string
  className?: string
}

export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  format = (v) => String(v),
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
  className,
}: SliderProps) {
  const id = useId()
  const pct = ((value - min) / (max - min)) * 100
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      htmlFor={id}
      className={className}
    >
      <div className="flex items-center gap-3">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ background: `linear-gradient(to right, var(--color-primary-500) ${pct}%, var(--line) ${pct}%)` }}
          className={cn(
            "h-2 w-full cursor-pointer appearance-none rounded-full focus-ring",
            "[&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-primary-500 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-card",
            "[&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-primary-500 [&::-moz-range-thumb]:bg-white",
          )}
        />
        {showValue && (
          <span className="w-12 shrink-0 rounded-lg bg-surface-2 py-1 text-center text-xs font-semibold">
            {format(value)}
          </span>
        )}
      </div>
    </Field>
  )
}
