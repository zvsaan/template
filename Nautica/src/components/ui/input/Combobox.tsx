"use client"

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react"
import { Check, ChevronDown, Search, X } from "lucide-react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"
import { controlBase } from "./Input"

export interface ComboOption {
  value: string
  label: string
  description?: string
  icon?: ReactNode
  group?: string
  disabled?: boolean
}

interface BaseProps extends Omit<FieldProps, "children" | "htmlFor"> {
  options: ComboOption[]
  placeholder?: string
  searchPlaceholder?: string
  /** Bisa dikosongkan lewat tombol ×. */
  clearable?: boolean
  /** Izinkan ketik nilai baru yang belum ada di daftar. */
  creatable?: boolean
  onCreate?: (label: string) => void
  disabled?: boolean
  size?: "sm" | "md" | "lg"
  shape?: "pill" | "rounded"
  emptyText?: string
  className?: string
}
export interface ComboboxProps extends BaseProps {
  value?: string
  onChange?: (v: string | undefined) => void
}
export interface MultiSelectProps extends BaseProps {
  value: string[]
  onChange: (v: string[]) => void
  /** Maks chip ditampilkan, sisanya "+N". */ maxChips?: number
}

const sizes = { sm: "min-h-9 text-sm", md: "min-h-11 text-sm", lg: "min-h-12 text-base" }

function useOpen() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("mousedown", onDoc)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDoc)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])
  return { open, setOpen, ref }
}

function List({
  options,
  q,
  setQ,
  isSelected,
  onPick,
  creatable,
  onCreate,
  emptyText,
  searchPlaceholder,
  inputRef,
}: {
  options: ComboOption[]
  q: string
  setQ: (s: string) => void
  isSelected: (v: string) => boolean
  onPick: (o: ComboOption) => void
  creatable?: boolean
  onCreate?: (l: string) => void
  emptyText: string
  searchPlaceholder: string
  inputRef: React.RefObject<HTMLInputElement | null>
}) {
  const filtered = useMemo(() => {
    const k = q.toLowerCase()
    return options.filter((o) => !k || o.label.toLowerCase().includes(k) || o.description?.toLowerCase().includes(k))
  }, [options, q])
  const groups = useMemo(() => {
    const m = new Map<string, ComboOption[]>()
    filtered.forEach((o) => {
      const g = o.group ?? ""
      m.set(g, [...(m.get(g) ?? []), o])
    })
    return [...m.entries()]
  }, [filtered])
  const exact = filtered.some((o) => o.label.toLowerCase() === q.toLowerCase())
  const [cursor, setCursor] = useState(-1)
  const flat = groups.flatMap(([, o]) => o).filter((o) => !o.disabled)
  useEffect(() => {
    setCursor(-1)
  }, [q])
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setCursor((c) => (c + 1) % Math.max(1, flat.length))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setCursor((c) => (c - 1 + flat.length) % Math.max(1, flat.length))
    } else if (e.key === "Enter") {
      e.preventDefault()
      if (cursor >= 0 && flat[cursor]) onPick(flat[cursor])
      else if (creatable && q && !exact) {
        onCreate?.(q)
        setQ("")
      }
    }
  }
  return (
    <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl bg-elevated shadow-pop ring-1 ring-line animate-fade-up">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <Search className="size-4 text-fg-3" />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKey}
          placeholder={searchPlaceholder}
          className="w-full bg-transparent text-sm outline-none placeholder:text-fg-3"
        />
      </div>
      <div className="max-h-64 overflow-y-auto p-1.5">
        {filtered.length === 0 && !(creatable && q) && (
          <p className="px-3 py-6 text-center text-xs text-fg-3">{emptyText}</p>
        )}
        {groups.map(([g, opts]) => (
          <div key={g}>
            {g && <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-fg-3">{g}</p>}
            {opts.map((o) => {
              const sel = isSelected(o.value)
              const hi = flat[cursor] === o
              return (
                <button
                  key={o.value}
                  type="button"
                  disabled={o.disabled}
                  onClick={() => onPick(o)}
                  onMouseEnter={() => setCursor(flat.indexOf(o))}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors",
                    o.disabled ? "opacity-40" : hi ? "bg-surface-2" : "",
                    sel ? "font-semibold text-primary-600" : "text-fg-2",
                  )}
                >
                  {o.icon && <span className="[&>svg]:size-4">{o.icon}</span>}
                  <span className="flex-1 min-w-0">
                    <span className="block truncate">{o.label}</span>
                    {o.description && (
                      <span className="block truncate text-xs font-normal text-fg-3">{o.description}</span>
                    )}
                  </span>
                  {sel && <Check className="size-4" />}
                </button>
              )
            })}
          </div>
        ))}
        {creatable && q && !exact && (
          <button
            type="button"
            onClick={() => {
              onCreate?.(q)
              setQ("")
            }}
            className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-500/10"
          >
            + Tambah “{q}”
          </button>
        )}
      </div>
    </div>
  )
}

/** Select dengan pencarian (single). */
export function Combobox({
  options,
  value,
  onChange,
  placeholder = "Pilih…",
  searchPlaceholder = "Cari…",
  clearable,
  creatable,
  onCreate,
  disabled,
  size = "md",
  shape = "pill",
  emptyText = "Tidak ditemukan",
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: ComboboxProps) {
  const id = useId()
  const { open, setOpen, ref } = useOpen()
  const [q, setQ] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0)
    else setQ("")
  }, [open])
  const current = options.find((o) => o.value === value)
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
          aria-haspopup="listbox"
          aria-expanded={open}
          className={cn(
            controlBase,
            sizes[size],
            shape === "pill" ? "rounded-full" : "rounded-xl",
            "flex items-center gap-2 px-4 text-left",
            error && "border-danger-500",
          )}
        >
          {current?.icon && <span className="[&>svg]:size-4 text-fg-3">{current.icon}</span>}
          <span className={cn("flex-1 truncate", !current && "text-fg-3")}>{current?.label ?? placeholder}</span>
          {clearable && current && (
            <span
              role="button"
              aria-label="Kosongkan"
              onClick={(e) => {
                e.stopPropagation()
                onChange?.(undefined)
              }}
              className="rounded-full p-0.5 text-fg-3 hover:bg-surface-2 hover:text-fg"
            >
              <X className="size-3.5" />
            </span>
          )}
          <ChevronDown className={cn("size-4 text-fg-3 transition-transform", open && "rotate-180")} />
        </button>
        {open && (
          <List
            options={options}
            q={q}
            setQ={setQ}
            isSelected={(v) => v === value}
            onPick={(o) => {
              onChange?.(o.value)
              setOpen(false)
            }}
            creatable={creatable}
            onCreate={(l) => {
              onCreate?.(l)
              setOpen(false)
            }}
            emptyText={emptyText}
            searchPlaceholder={searchPlaceholder}
            inputRef={inputRef}
          />
        )}
      </div>
    </Field>
  )
}

/** Select multi dengan chip (bisa cari, hapus per chip, kosongkan semua). */
export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Pilih…",
  searchPlaceholder = "Cari…",
  clearable = true,
  creatable,
  onCreate,
  disabled,
  size = "md",
  shape = "pill",
  emptyText = "Tidak ditemukan",
  maxChips = 3,
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: MultiSelectProps) {
  const id = useId()
  const { open, setOpen, ref } = useOpen()
  const [q, setQ] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0)
    else setQ("")
  }, [open])
  const selected = value.map((v) => options.find((o) => o.value === v)).filter(Boolean) as ComboOption[]
  const toggle = (o: ComboOption) =>
    onChange(value.includes(o.value) ? value.filter((v) => v !== o.value) : [...value, o.value])
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner ?? (value.length ? `${value.length} dipilih` : undefined)}
      htmlFor={id}
      className={className}
    >
      <div ref={ref} className="relative">
        <div
          id={id}
          role="button"
          tabIndex={disabled ? -1 : 0}
          onClick={() => !disabled && setOpen((o) => !o)}
          onKeyDown={(e) => e.key === "Enter" && setOpen((o) => !o)}
          className={cn(
            controlBase,
            sizes[size],
            shape === "pill" ? "rounded-[22px]" : "rounded-xl",
            "flex cursor-pointer flex-wrap items-center gap-1.5 py-1.5 pl-2.5 pr-3",
            disabled && "cursor-not-allowed",
            error && "border-danger-500",
          )}
        >
          {selected.length === 0 && <span className="px-1.5 text-fg-3">{placeholder}</span>}
          {selected.slice(0, maxChips).map((o) => (
            <span
              key={o.value}
              className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-500/15 dark:text-primary-300"
            >
              {o.label}
              <button
                type="button"
                aria-label={`Hapus ${o.label}`}
                onClick={(e) => {
                  e.stopPropagation()
                  toggle(o)
                }}
                className="rounded-full hover:bg-primary-100 dark:hover:bg-primary-500/25"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
          {selected.length > maxChips && (
            <span className="rounded-full bg-surface-2 px-2 py-1 text-xs font-semibold text-fg-2">
              +{selected.length - maxChips}
            </span>
          )}
          <span className="ml-auto flex items-center gap-1">
            {clearable && value.length > 0 && (
              <button
                type="button"
                aria-label="Kosongkan semua"
                onClick={(e) => {
                  e.stopPropagation()
                  onChange([])
                }}
                className="rounded-full p-0.5 text-fg-3 hover:bg-surface-2 hover:text-fg"
              >
                <X className="size-3.5" />
              </button>
            )}
            <ChevronDown className={cn("size-4 text-fg-3 transition-transform", open && "rotate-180")} />
          </span>
        </div>
        {open && (
          <List
            options={options}
            q={q}
            setQ={setQ}
            isSelected={(v) => value.includes(v)}
            onPick={toggle}
            creatable={creatable}
            onCreate={onCreate}
            emptyText={emptyText}
            searchPlaceholder={searchPlaceholder}
            inputRef={inputRef}
          />
        )}
      </div>
    </Field>
  )
}
