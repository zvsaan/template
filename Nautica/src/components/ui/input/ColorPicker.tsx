"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Check, Pipette } from "lucide-react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"
import { controlBase } from "./Input"

export const SWATCHES = [
  "#3b6cff",
  "#6a5cff",
  "#22c8ff",
  "#10b981",
  "#f59e0b",
  "#f43f5e",
  "#8b5cf6",
  "#ec4899",
  "#0ea5e9",
  "#14b8a6",
  "#f97316",
  "#64748b",
  "#0f1730",
  "#ffffff",
]

export interface ColorPickerProps extends Omit<FieldProps, "children" | "htmlFor"> {
  value: string
  onChange: (hex: string) => void
  swatches?: string[]
  /** Tampilkan input HEX & native picker. */
  custom?: boolean
  shape?: "pill" | "rounded"
  disabled?: boolean
  className?: string
}

const valid = (s: string) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s)

/** Pemilih warna: swatch preset + input HEX + native color picker. */
export function ColorPicker({
  value,
  onChange,
  swatches = SWATCHES,
  custom = true,
  shape = "pill",
  disabled,
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: ColorPickerProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [hex, setHex] = useState(value)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    setHex(value)
  }, [value])
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDoc)
    return () => document.removeEventListener("mousedown", onDoc)
  }, [open])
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
      <div ref={ref} className="relative">
        <button
          id={id}
          type="button"
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            controlBase,
            "flex h-11 items-center gap-3 px-3 text-left text-sm",
            shape === "pill" ? "rounded-full" : "rounded-xl",
          )}
        >
          <span className="size-6 rounded-full ring-1 ring-black/10" style={{ background: value }} />
          <span className="flex-1 font-mono uppercase">{value}</span>
          <Pipette className="size-4 text-fg-3" />
        </button>
        {open && (
          <div className="absolute z-50 mt-2 w-64 rounded-2xl bg-elevated p-3 shadow-pop ring-1 ring-line animate-fade-up">
            <div className="grid grid-cols-7 gap-2">
              {swatches.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={c}
                  onClick={() => {
                    onChange(c)
                    setOpen(false)
                  }}
                  className="flex size-7 items-center justify-center rounded-full ring-1 ring-black/10 transition-transform hover:scale-110 focus-ring"
                  style={{ background: c }}
                >
                  {c.toLowerCase() === value.toLowerCase() && (
                    <Check className={cn("size-3.5", c === "#ffffff" ? "text-fg" : "text-white")} strokeWidth={3} />
                  )}
                </button>
              ))}
            </div>
            {custom && (
              <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
                <label
                  className="relative size-9 shrink-0 cursor-pointer overflow-hidden rounded-xl ring-1 ring-line"
                  style={{ background: value }}
                >
                  <input
                    type="color"
                    value={valid(value) && value.length === 7 ? value : "#000000"}
                    onChange={(e) => onChange(e.target.value)}
                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                    aria-label="Pilih warna"
                  />
                </label>
                <input
                  value={hex}
                  onChange={(e) => {
                    setHex(e.target.value)
                    if (valid(e.target.value)) onChange(e.target.value)
                  }}
                  placeholder="#000000"
                  className={cn(
                    "h-9 flex-1 rounded-xl border border-line-strong bg-surface px-3 font-mono text-sm uppercase outline-none focus-ring",
                    hex && !valid(hex) && "border-danger-500",
                  )}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </Field>
  )
}
