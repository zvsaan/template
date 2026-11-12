"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/cn"

export interface PopoverProps {
  trigger: ReactNode
  title?: ReactNode
  children: ReactNode
  side?: "top" | "bottom" | "left" | "right"
  className?: string
}

const pos = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
}

/** Popover klik — kotak konten kaya (judul + isi), beda dari Tooltip yang cuma teks hover. */
export function Popover({ trigger, title, children, side = "bottom", className }: PopoverProps) {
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
    <div ref={ref} className="relative inline-flex">
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div
          role="dialog"
          className={cn(
            "absolute z-50 w-64 rounded-2xl border border-line bg-elevated shadow-pop animate-fade-up",
            pos[side],
            className,
          )}
        >
          {title && <div className="border-b border-line px-4 py-2.5 text-sm font-semibold">{title}</div>}
          <div className="px-4 py-3 text-sm text-fg-2">{children}</div>
        </div>
      )}
    </div>
  )
}
