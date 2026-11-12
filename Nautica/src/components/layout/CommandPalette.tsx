"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { CornerDownLeft, Search } from "lucide-react"

import { cn } from "@/lib/cn"
import { NAV } from "@/lib/nav-config"
import { useFocusTrap } from "@/lib/use-focus-trap"
import { Kbd } from "@/components/ui/misc"
import { Portal } from "@/components/ui/overlay/Portal"

interface Entry {
  label: string
  href: string
  group: string
  parent?: string
  icon: React.ElementType
}

/** Palet perintah ⌘K — cari semua halaman di menu, navigasi dengan keyboard. */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter()
  const [q, setQ] = useState("")
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const trap = useFocusTrap<HTMLDivElement>(open)

  const entries = useMemo<Entry[]>(
    () =>
      NAV.flatMap((g) =>
        g.items.flatMap((it) =>
          it.children
            ? it.children.map((c) => ({
                label: c.label,
                href: c.href,
                group: g.title,
                parent: it.label,
                icon: it.icon,
              }))
            : [{ label: it.label, href: it.href!, group: g.title, icon: it.icon }],
        ),
      ),
    [],
  )
  const results = useMemo(() => {
    const k = q.trim().toLowerCase()
    return (
      k ? entries.filter((e) => (e.label + " " + (e.parent ?? "") + " " + e.group).toLowerCase().includes(k)) : entries
    ).slice(0, 12)
  }, [q, entries])

  const go = (href: string) => {
    onClose()
    router.push(href)
  }
  useEffect(() => {
    if (open) {
      setQ("")
      setCursor(0)
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])
  useEffect(() => {
    setCursor(0)
  }, [q])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setCursor((c) => (c + 1) % Math.max(1, results.length))
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        setCursor((c) => (c - 1 + results.length) % Math.max(1, results.length))
      }
      if (e.key === "Enter" && results[cursor]) {
        go(results[cursor].href)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, results, cursor]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null

  return (
    <Portal>
      <div
        className="fixed inset-0 z-[95] flex items-start justify-center p-4 pt-[12vh]"
        role="dialog"
        aria-modal="true"
      >
        <div className="absolute inset-0 bg-fg/40 backdrop-blur-[2px] dark:bg-black/60" onClick={onClose} />
        <div
          ref={trap}
          tabIndex={-1}
          className="relative w-full max-w-xl overflow-hidden rounded-[var(--radius-panel)] bg-elevated shadow-pop outline-none ring-1 ring-line animate-fade-up"
        >
          <div className="flex items-center gap-3 border-b border-line px-5 py-4">
            <Search className="size-5 text-fg-3" />
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari halaman… (mis. 'tabel', 'badge')"
              className="flex-1 bg-transparent text-base outline-none placeholder:text-fg-3"
            />
            <Kbd>Esc</Kbd>
          </div>
          <ul className="max-h-[60vh] overflow-y-auto p-2">
            {results.length === 0 && (
              <li className="px-4 py-10 text-center text-sm text-fg-3">Tidak ada halaman yang cocok.</li>
            )}
            {results.map((r, i) => (
              <li key={r.href}>
                <button
                  onClick={() => go(r.href)}
                  onMouseEnter={() => setCursor(i)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors",
                    i === cursor ? "bg-primary-50 dark:bg-primary-500/15" : "hover:bg-surface-2",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex size-9 items-center justify-center rounded-xl",
                      i === cursor ? "bg-brand-gradient text-white" : "bg-surface-2 text-fg-2",
                    )}
                  >
                    <r.icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{r.label}</span>
                    <span className="block truncate text-xs text-fg-3">
                      {r.group}
                      {r.parent && ` › ${r.parent}`}
                    </span>
                  </span>
                  {i === cursor && <CornerDownLeft className="size-4 text-fg-3" />}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 border-t border-line px-5 py-2.5 text-[11px] text-fg-3">
            <span>
              <Kbd>↑</Kbd> <Kbd>↓</Kbd> navigasi
            </span>
            <span>
              <Kbd>↵</Kbd> buka
            </span>
            <span className="ml-auto">
              <Kbd>⌘</Kbd> <Kbd>K</Kbd> buka/tutup
            </span>
          </div>
        </div>
      </div>
    </Portal>
  )
}
