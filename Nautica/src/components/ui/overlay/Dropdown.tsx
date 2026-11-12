"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Check, Search } from "lucide-react"

import { cn } from "@/lib/cn"
import { Kbd } from "../misc/Misc"

export interface DropdownItem {
  label: ReactNode
  /** Teks kecil di bawah label. */
  description?: ReactNode
  icon?: ReactNode
  /** Pintasan keyboard di kanan, mis. "⌘E". */
  shortcut?: string
  onSelect?: () => void
  danger?: boolean
  disabled?: boolean
  /** Baris pemisah. */
  divider?: boolean
  /** Judul seksi (non-klik). */
  header?: boolean
  /** Item bisa dicentang (menu opsi). */
  checked?: boolean
}

export interface DropdownProps {
  trigger: ReactNode
  items: DropdownItem[]
  align?: "left" | "right"
  /** Tampilkan kotak pencarian di atas menu. */
  searchable?: boolean
  searchPlaceholder?: string
  /** Lebar menu, mis. "w-64". */
  width?: string
  /** Tutup menu setelah item diklik (default true; matikan untuk menu checkbox). */
  closeOnSelect?: boolean
  className?: string
}

const textOf = (n: ReactNode): string => (typeof n === "string" || typeof n === "number" ? String(n) : "")

export function Dropdown({
  trigger,
  items,
  align = "right",
  searchable,
  searchPlaceholder = "Cari…",
  width = "min-w-52",
  closeOnSelect = true,
  className,
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState("")
  const [cursor, setCursor] = useState(-1)
  const ref = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const visible = useMemo(() => {
    if (!q) return items
    const k = q.toLowerCase()
    return items.filter(
      (it) => !it.divider && !it.header && (textOf(it.label) + textOf(it.description)).toLowerCase().includes(k),
    )
  }, [items, q])
  const selectable = visible.map((it, i) => (!it.divider && !it.header && !it.disabled ? i : -1)).filter((i) => i >= 0)

  const pick = (it: DropdownItem) => {
    if (it.disabled) return
    it.onSelect?.()
    if (closeOnSelect && it.checked === undefined) setOpen(false)
  }

  useEffect(() => {
    if (!open) {
      setQ("")
      setCursor(-1)
      return
    }
    if (searchable) setTimeout(() => inputRef.current?.focus(), 0)
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setCursor((c) => selectable[(selectable.indexOf(c) + 1) % selectable.length] ?? -1)
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        setCursor((c) => selectable[(selectable.indexOf(c) - 1 + selectable.length) % selectable.length] ?? -1)
      }
      if (e.key === "Enter" && cursor >= 0) {
        e.preventDefault()
        pick(visible[cursor])
      }
    }
    document.addEventListener("mousedown", onDoc)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDoc)
      document.removeEventListener("keydown", onKey)
    }
  }, [open, cursor, selectable.join(","), searchable]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={ref} className={cn("relative inline-block", className)}>
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute z-50 mt-2 overflow-hidden rounded-2xl bg-elevated shadow-pop ring-1 ring-line animate-fade-up",
            width,
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {searchable && (
            <div className="flex items-center gap-2 border-b border-line px-3 py-2">
              <Search className="size-4 text-fg-3" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value)
                  setCursor(-1)
                }}
                placeholder={searchPlaceholder}
                className="w-full bg-transparent text-sm outline-none placeholder:text-fg-3"
              />
            </div>
          )}
          <div className="max-h-72 overflow-y-auto p-1.5">
            {visible.length === 0 && <p className="px-3 py-6 text-center text-xs text-fg-3">Tidak ditemukan</p>}
            {visible.map((it, i) => {
              if (it.divider) return <div key={i} className="my-1 h-px bg-line" />
              if (it.header)
                return (
                  <p key={i} className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-fg-3">
                    {it.label}
                  </p>
                )
              const hi = cursor === i
              return (
                <button
                  key={i}
                  role={it.checked !== undefined ? "menuitemcheckbox" : "menuitem"}
                  aria-checked={it.checked}
                  disabled={it.disabled}
                  onClick={() => pick(it)}
                  onMouseEnter={() => setCursor(i)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors [&>svg]:size-4",
                    it.disabled
                      ? "opacity-40 cursor-not-allowed"
                      : it.danger
                        ? cn("text-danger-600", hi && "bg-danger-50 dark:bg-danger-500/10")
                        : cn("text-fg-2", hi && "bg-surface-2 text-fg"),
                  )}
                >
                  {it.checked !== undefined ? (
                    <span
                      className={cn(
                        "inline-flex size-4 items-center justify-center rounded-md border",
                        it.checked ? "border-primary-500 bg-primary-500 text-white" : "border-line-strong",
                      )}
                    >
                      {it.checked && <Check className="size-3" strokeWidth={3} />}
                    </span>
                  ) : (
                    it.icon
                  )}
                  <span className="flex-1 min-w-0">
                    <span className="block truncate">{it.label}</span>
                    {it.description && (
                      <span className="block truncate text-xs font-normal text-fg-3">{it.description}</span>
                    )}
                  </span>
                  {it.shortcut && <Kbd className="h-5">{it.shortcut}</Kbd>}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
