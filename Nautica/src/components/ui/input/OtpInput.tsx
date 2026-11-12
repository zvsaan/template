"use client"

import { useRef } from "react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"

export interface OtpInputProps extends Omit<FieldProps, "children" | "htmlFor"> {
  value: string
  onChange: (v: string) => void
  length?: number
  /** Selesai diisi penuh. */
  onComplete?: (v: string) => void
  /** Sembunyikan digit (•). */
  masked?: boolean
  size?: "md" | "lg"
  disabled?: boolean
  className?: string
}

/** Input kode OTP: auto-fokus ke kotak berikutnya, Backspace mundur, paste sekaligus, panah kiri/kanan. */
export function OtpInput({
  value,
  onChange,
  length = 6,
  onComplete,
  masked,
  size = "md",
  disabled,
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const digits = Array.from({ length }, (_, i) => value[i] ?? "")
  const set = (next: string) => {
    const v = next.slice(0, length)
    onChange(v)
    if (v.length === length) onComplete?.(v)
  }
  const focus = (i: number) => refs.current[Math.max(0, Math.min(length - 1, i))]?.focus()

  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      className={className}
    >
      <div
        className="flex items-center gap-2"
        onPaste={(e) => {
          e.preventDefault()
          const t = e.clipboardData.getData("text").replace(/\D/g, "")
          if (t) {
            set(t)
            focus(Math.min(t.length, length - 1))
          }
        }}
      >
        {digits.map((d, i) => (
          <span key={i} className="flex items-center gap-2">
            {i === Math.floor(length / 2) && length >= 6 && <span className="h-0.5 w-3 rounded bg-line-strong" />}
            <input
              ref={(el) => {
                refs.current[i] = el
              }}
              value={d}
              inputMode="numeric"
              autoComplete="one-time-code"
              disabled={disabled}
              type={masked ? "password" : "text"}
              maxLength={1}
              aria-label={`Digit ${i + 1}`}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                const c = e.target.value.replace(/\D/g, "").slice(-1)
                const arr = [...digits]
                arr[i] = c
                set(arr.join(""))
                if (c) focus(i + 1)
              }}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !d) {
                  e.preventDefault()
                  const arr = [...digits]
                  arr[i - 1] = ""
                  set(arr.join(""))
                  focus(i - 1)
                }
                if (e.key === "ArrowLeft") focus(i - 1)
                if (e.key === "ArrowRight") focus(i + 1)
              }}
              className={cn(
                "rounded-2xl border border-line-strong bg-surface text-center font-bold tabular-nums transition-colors focus-ring hover:border-primary-300 disabled:opacity-50",
                size === "lg" ? "size-14 text-2xl" : "size-12 text-xl",
                d && "border-primary-400",
                error && "border-danger-500",
              )}
            />
          </span>
        ))}
      </div>
    </Field>
  )
}
