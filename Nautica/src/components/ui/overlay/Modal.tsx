"use client"

import { useEffect, type ReactNode } from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/cn"
import { useFocusTrap } from "@/lib/use-focus-trap"
import { Portal } from "./Portal"

export type ModalSize = "sm" | "md" | "lg" | "xl" | "full"

export interface ModalProps {
  open: boolean
  onClose: () => void
  title?: ReactNode
  description?: ReactNode
  size?: ModalSize
  footer?: ReactNode
  /** Tutup saat klik latar (default true). */
  dismissible?: boolean
  children?: ReactNode
  className?: string
}

const sizes: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-[95vw] h-[90vh]",
}

export function Modal({
  open,
  onClose,
  title,
  description,
  size = "md",
  footer,
  dismissible = true,
  children,
  className,
}: ModalProps) {
  const trap = useFocusTrap<HTMLDivElement>(open)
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
  return (
    <Portal>
      <div
        className="fixed inset-0 z-[90] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
      >
        <div
          className="absolute inset-0 bg-fg/40 backdrop-blur-[2px] dark:bg-black/60 animate-fade-up"
          onClick={dismissible ? onClose : undefined}
        />
        <div
          ref={trap}
          tabIndex={-1}
          className={cn(
            "relative flex w-full flex-col rounded-[var(--radius-panel)] bg-elevated shadow-pop outline-none animate-fade-up max-h-[90vh]",
            sizes[size],
            className,
          )}
        >
          {(title || description) && (
            <div className="flex items-start justify-between gap-4 px-7 pt-7">
              <div>
                {title && (
                  <h2 id="modal-title" className="text-lg font-extrabold">
                    {title}
                  </h2>
                )}
                {description && <p className="mt-1 text-sm text-fg-3">{description}</p>}
              </div>
              <button
                onClick={onClose}
                aria-label="Tutup"
                className="rounded-full p-2 text-fg-3 hover:bg-surface-2 hover:text-fg focus-ring"
              >
                <X className="size-5" />
              </button>
            </div>
          )}
          <div className="flex-1 overflow-y-auto px-7 py-6">{children}</div>
          {footer && <div className="flex items-center justify-end gap-3 border-t border-line px-7 py-5">{footer}</div>}
        </div>
      </div>
    </Portal>
  )
}
