"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/cn"
import { Avatar } from "../avatar"
import { Badge } from "../badge"

export interface NotificationItem {
  id: string | number
  author: string
  avatar?: string
  message: ReactNode
  time: string
  category?: string
  unread?: boolean
}

export function NotificationList({ items, className }: { items: NotificationItem[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line", className)}>
      {items.map((n) => (
        <li
          key={n.id}
          className={cn(
            "flex gap-3 px-4 py-3 transition-colors hover:bg-surface-2",
            n.unread && "bg-primary-25 dark:bg-primary-500/5",
          )}
        >
          <Avatar name={n.author} src={n.avatar} size="md" status={n.unread ? "online" : undefined} />
          <div className="min-w-0 flex-1 text-sm">
            <p className="text-fg-2">
              <b className="text-fg">{n.author}</b> {n.message}
            </p>
            <p className="mt-1 flex items-center gap-2 text-xs text-fg-3">
              {n.category && (
                <Badge size="sm" tone="neutral">
                  {n.category}
                </Badge>
              )}
              {n.time}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function NotificationDropdown({ trigger, items }: { trigger: ReactNode; items: NotificationItem[] }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDoc)
    return () => document.removeEventListener("mousedown", onDoc)
  }, [open])
  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[min(92vw,380px)] overflow-hidden rounded-2xl border border-line bg-elevated shadow-pop animate-fade-up">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="text-sm font-semibold">Notifikasi</p>
            <button onClick={() => setOpen(false)} aria-label="Tutup" className="text-fg-3 hover:text-fg">
              <X className="size-4" />
            </button>
          </div>
          <NotificationList items={items} className="max-h-[360px] overflow-y-auto" />
          <Link
            href="/notifications"
            onClick={() => setOpen(false)}
            className="block border-t border-line py-3 text-center text-sm font-semibold text-primary-600 hover:bg-surface-2"
          >
            Lihat semua
          </Link>
        </div>
      )}
    </div>
  )
}
