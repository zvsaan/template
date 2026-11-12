"use client"

import { useId, useState } from "react"
import { ChevronDown, ChevronUp, Search } from "lucide-react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"
import { controlBase } from "./Input"

type FieldBits = Omit<FieldProps, "children" | "htmlFor">

/* ------------------------------------------------------------------ Number */
export interface NumberInputProps extends FieldBits {
  value: number | null
  onChange: (v: number | null) => void
  min?: number
  max?: number
  step?: number
  /** Teks satuan di kanan, mis. "kg". */
  suffix?: string
  /** Tampilkan tombol ± (default true). */
  steppers?: boolean
  placeholder?: string
  disabled?: boolean
  shape?: "pill" | "rounded"
  className?: string
}

export function NumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
  steppers = true,
  placeholder,
  disabled,
  shape = "pill",
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: NumberInputProps) {
  const id = useId()
  const clamp = (n: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n))
  const bump = (d: number) => onChange(clamp((value ?? 0) + d * step))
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
      <div className="relative flex items-center">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value ?? ""}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
          onBlur={() => value !== null && onChange(clamp(value))}
          className={cn(
            controlBase,
            "h-11 px-4 text-sm [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none",
            shape === "pill" ? "rounded-full" : "rounded-xl",
            (suffix || steppers) && "pr-20",
            error && "border-danger-500",
          )}
        />
        <span className="absolute right-2 flex items-center gap-1">
          {suffix && <span className="text-xs font-semibold text-fg-3">{suffix}</span>}
          {steppers && (
            <span className="flex flex-col overflow-hidden rounded-lg border border-line-strong">
              <button
                type="button"
                aria-label="Tambah"
                disabled={disabled}
                onClick={() => bump(1)}
                className="px-1.5 py-0.5 text-fg-3 hover:bg-surface-2 hover:text-fg"
              >
                <ChevronUp className="size-3" />
              </button>
              <button
                type="button"
                aria-label="Kurang"
                disabled={disabled}
                onClick={() => bump(-1)}
                className="border-t border-line-strong px-1.5 py-0.5 text-fg-3 hover:bg-surface-2 hover:text-fg"
              >
                <ChevronDown className="size-3" />
              </button>
            </span>
          )}
        </span>
      </div>
    </Field>
  )
}

/* ---------------------------------------------------------------- Currency */
export interface CurrencyInputProps extends FieldBits {
  value: number | null
  onChange: (v: number | null) => void
  /** Prefix mata uang (default "Rp"). */
  currency?: string
  placeholder?: string
  disabled?: boolean
  shape?: "pill" | "rounded"
  className?: string
}

const fmtID = (n: number) => n.toLocaleString("id-ID")

/** Input uang: format ribuan otomatis saat mengetik, nilai tersimpan sebagai number. */
export function CurrencyInput({
  value,
  onChange,
  currency = "Rp",
  placeholder = "0",
  disabled,
  shape = "pill",
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: CurrencyInputProps) {
  const id = useId()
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
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-4 text-sm font-semibold text-fg-3">{currency}</span>
        <input
          id={id}
          inputMode="numeric"
          value={value === null ? "" : fmtID(value)}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => {
            const d = e.target.value.replace(/[^0-9]/g, "")
            onChange(d ? Number(d) : null)
          }}
          className={cn(
            controlBase,
            "h-11 px-4 text-sm tabular-nums",
            shape === "pill" ? "rounded-full" : "rounded-xl",
            currency.length > 2 ? "pl-16" : "pl-12",
            error && "border-danger-500",
          )}
        />
      </div>
    </Field>
  )
}

/* ------------------------------------------------------------------- Phone */
export const COUNTRIES = [
  { iso: "ID", name: "Indonesia", dial: "+62", flag: "🇮🇩" },
  { iso: "SG", name: "Singapura", dial: "+65", flag: "🇸🇬" },
  { iso: "MY", name: "Malaysia", dial: "+60", flag: "🇲🇾" },
  { iso: "US", name: "Amerika Serikat", dial: "+1", flag: "🇺🇸" },
  { iso: "GB", name: "Inggris", dial: "+44", flag: "🇬🇧" },
  { iso: "AU", name: "Australia", dial: "+61", flag: "🇦🇺" },
  { iso: "JP", name: "Jepang", dial: "+81", flag: "🇯🇵" },
  { iso: "KR", name: "Korea Selatan", dial: "+82", flag: "🇰🇷" },
  { iso: "CN", name: "Tiongkok", dial: "+86", flag: "🇨🇳" },
  { iso: "IN", name: "India", dial: "+91", flag: "🇮🇳" },
]

export interface PhoneInputProps extends FieldBits {
  value: string
  onChange: (full: string, parts: { dial: string; number: string; iso: string }) => void
  defaultIso?: string
  placeholder?: string
  disabled?: boolean
  shape?: "pill" | "rounded"
  className?: string
}

/** Input telepon: pilih negara (bisa dicari), angka saja, 0 di depan dibuang. */
export function PhoneInput({
  value,
  onChange,
  defaultIso = "ID",
  placeholder = "812 3456 7890",
  disabled,
  shape = "pill",
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: PhoneInputProps) {
  const id = useId()
  const [iso, setIso] = useState(defaultIso)
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState("")
  const c = COUNTRIES.find((x) => x.iso === iso) ?? COUNTRIES[0]
  const list = COUNTRIES.filter(
    (x) =>
      !q ||
      x.name.toLowerCase().includes(q.toLowerCase()) ||
      x.dial.includes(q) ||
      x.iso.toLowerCase().includes(q.toLowerCase()),
  )
  const emit = (num: string, dial = c.dial, i = iso) =>
    onChange(num ? `${dial}${num}` : "", { dial, number: num, iso: i })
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
      <div className="relative flex items-stretch">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "inline-flex items-center gap-1.5 border border-r-0 border-line-strong bg-surface-2 px-3 text-sm font-semibold hover:bg-surface",
            shape === "pill" ? "rounded-l-full" : "rounded-l-xl",
          )}
        >
          <span className="text-base leading-none">{c.flag}</span>
          {c.dial}
          <ChevronDown className="size-3.5 text-fg-3" />
        </button>
        <input
          id={id}
          inputMode="tel"
          value={value.replace(c.dial, "")}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => emit(e.target.value.replace(/[^0-9]/g, "").replace(/^0+/, ""))}
          className={cn(
            controlBase,
            "h-11 px-4 text-sm",
            shape === "pill" ? "rounded-r-full" : "rounded-r-xl",
            error && "border-danger-500",
          )}
        />
        {open && (
          <div className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl bg-elevated shadow-pop ring-1 ring-line animate-fade-up">
            <div className="flex items-center gap-2 border-b border-line px-3 py-2">
              <Search className="size-4 text-fg-3" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari negara / kode…"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <ul className="max-h-56 overflow-y-auto p-1.5">
              {list.map((x) => (
                <li key={x.iso}>
                  <button
                    type="button"
                    onClick={() => {
                      setIso(x.iso)
                      setOpen(false)
                      setQ("")
                      emit(value.replace(c.dial, ""), x.dial, x.iso)
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-2",
                      x.iso === iso && "font-semibold text-primary-600",
                    )}
                  >
                    <span className="text-base">{x.flag}</span>
                    <span className="flex-1">{x.name}</span>
                    <span className="text-xs text-fg-3">{x.dial}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Field>
  )
}

/* --------------------------------------------------------------- Tag input */
export interface TagInputProps extends FieldBits {
  value: string[]
  onChange: (v: string[]) => void
  placeholder?: string
  /** Saran yang muncul saat mengetik. */
  suggestions?: string[]
  max?: number
  disabled?: boolean
  className?: string
}

/** Input tag/chip: Enter atau koma menambah, Backspace menghapus terakhir. */
export function TagInput({
  value,
  onChange,
  placeholder = "Ketik lalu Enter…",
  suggestions = [],
  max,
  disabled,
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: TagInputProps) {
  const id = useId()
  const [text, setText] = useState("")
  const add = (t: string) => {
    const v = t.trim()
    if (!v || value.includes(v) || (max && value.length >= max)) return
    onChange([...value, v])
    setText("")
  }
  const sugg = text
    ? suggestions.filter((s) => s.toLowerCase().includes(text.toLowerCase()) && !value.includes(s)).slice(0, 6)
    : []
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner ?? (max ? `${value.length}/${max}` : undefined)}
      htmlFor={id}
      className={className}
    >
      <div className="relative">
        <div
          className={cn(
            controlBase,
            "flex min-h-11 flex-wrap items-center gap-1.5 rounded-[22px] py-1.5 pl-2.5 pr-3",
            error && "border-danger-500",
          )}
          onClick={() => document.getElementById(id)?.focus()}
        >
          {value.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-500/15 dark:text-primary-300"
            >
              {t}
              <button
                type="button"
                aria-label={`Hapus ${t}`}
                onClick={() => onChange(value.filter((x) => x !== t))}
                className="rounded-full hover:bg-primary-100"
              >
                ×
              </button>
            </span>
          ))}
          <input
            id={id}
            value={text}
            disabled={disabled}
            placeholder={value.length ? "" : placeholder}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault()
                add(text)
              }
              if (e.key === "Backspace" && !text && value.length) onChange(value.slice(0, -1))
            }}
            className="min-w-[120px] flex-1 bg-transparent px-1.5 text-sm outline-none placeholder:text-fg-3"
          />
        </div>
        {sugg.length > 0 && (
          <div className="absolute z-50 mt-2 w-full rounded-2xl bg-elevated p-1.5 shadow-pop ring-1 ring-line animate-fade-up">
            {sugg.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => add(s)}
                className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-2"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>
    </Field>
  )
}
