"use client"

import { useEffect, type ReactNode } from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/cn"
import { useFocusTrap } from "@/lib/use-focus-trap"
import { Portal } from "./Portal"

export interface DrawerProps {
  open: boolean
  onClose: () => void
  title?: ReactNode
  side?: "left" | "right" | "top" | "bottom"
  /** Lebar (kiri/kanan) atau tinggi (atas/bawah), class Tailwind. */
  size?: string
  footer?: ReactNode
  children?: ReactNode
}

export function Drawer({ open, onClose, title, side = "right", size, footer, children }: DrawerProps) {
  const trap = useFocusTrap<HTMLElement>(open)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])

  if (!open) return null
  const horizontal = side === "left" || side === "right"
  const pos = {
    right: "right-3 top-3 bottom-3",
    left: "left-3 top-3 bottom-3",
    top: "top-3 left-3 right-3",
    bottom: "bottom-3 left-3 right-3",
  }[side]
  return (
    <Portal>
      <div className="fixed inset-0 z-[90]">
        <div className="absolute inset-0 bg-fg/40 backdrop-blur-[2px] dark:bg-black/60" onClick={onClose} />
        <aside
          ref={trap}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          className={cn(
            "absolute flex flex-col rounded-[var(--radius-panel)] bg-elevated shadow-pop outline-none animate-fade-up",
            pos,
            horizontal ? cn("w-full", size ?? "max-w-md") : cn("h-auto", size ?? "max-h-[70vh]"),
          )}
        >
          <div className="flex items-center justify-between px-6 pt-6 pb-4">
            <h2 className="text-lg font-extrabold">{title}</h2>
            <button
              onClick={onClose}
              aria-label="Tutup"
              className="rounded-full p-2 text-fg-3 hover:bg-surface-2 hover:text-fg focus-ring"
            >
              <X className="size-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 pb-6">{children}</div>
          {footer && <div className="flex items-center justify-end gap-3 border-t border-line px-6 py-4">{footer}</div>}
        </aside>
      </div>
    </Portal>
  )
}
