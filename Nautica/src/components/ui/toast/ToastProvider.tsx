"use client"

import { createContext, useCallback, useContext, useState, type ReactNode } from "react"
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react"

import { cn } from "@/lib/cn"
import { Portal } from "../overlay/Portal"

export type ToastTone = "info" | "success" | "warning" | "danger"
export interface ToastOptions {
  tone?: ToastTone
  title: ReactNode
  description?: ReactNode
  /** ms; 0 = tidak hilang otomatis. Default 4000. */
  duration?: number
  action?: { label: string; onClick: () => void }
  /** Posisi; default kanan-bawah. */
  position?: "top-right" | "bottom-right" | "top-center" | "bottom-center"
}
interface Toast extends ToastOptions {
  id: number
}

interface Api {
  toast: (t: ToastOptions) => number
  dismiss: (id: number) => void
  success: (title: ReactNode, description?: ReactNode) => number
  error: (title: ReactNode, description?: ReactNode) => number
  warning: (title: ReactNode, description?: ReactNode) => number
  info: (title: ReactNode, description?: ReactNode) => number
}
const ToastCtx = createContext<Api>({
  toast: () => 0,
  dismiss: () => {},
  success: () => 0,
  error: () => 0,
  warning: () => 0,
  info: () => 0,
})

/** Maks toast tampil bersamaan; yang paling lama dibuang. */
const MAX_TOASTS = 4
const icons: Record<ToastTone, ReactNode> = {
  info: <Info />,
  success: <CheckCircle2 />,
  warning: <AlertTriangle />,
  danger: <XCircle />,
}
const accent: Record<ToastTone, string> = {
  info: "text-info-500",
  success: "text-success-500",
  warning: "text-warning-500",
  danger: "text-danger-500",
}
const bar: Record<ToastTone, string> = {
  info: "bg-info-500",
  success: "bg-success-500",
  warning: "bg-warning-500",
  danger: "bg-danger-500",
}
const posCls = {
  "top-right": "top-4 right-4",
  "bottom-right": "bottom-4 right-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Toast[]>([])
  const dismiss = useCallback((id: number) => setItems((s) => s.filter((t) => t.id !== id)), [])
  const toast = useCallback(
    (t: ToastOptions) => {
      const id = Date.now() + Math.random()
      setItems((s) => [...s, { ...t, id }].slice(-MAX_TOASTS))
      const d = t.duration ?? 4000
      if (d > 0) setTimeout(() => dismiss(id), d)
      return id
    },
    [dismiss],
  )
  const api: Api = {
    toast,
    dismiss,
    success: (title, description) => toast({ tone: "success", title, description }),
    error: (title, description) => toast({ tone: "danger", title, description }),
    warning: (title, description) => toast({ tone: "warning", title, description }),
    info: (title, description) => toast({ tone: "info", title, description }),
  }
  const groups = Object.keys(posCls) as (keyof typeof posCls)[]

  return (
    <ToastCtx.Provider value={api}>
      {children}
      <Portal>
        {groups.map((p) => {
          const list = items.filter((t) => (t.position ?? "bottom-right") === p)
          if (!list.length) return null
          return (
            <div
              key={p}
              className={cn("pointer-events-none fixed z-[100] flex w-[min(92vw,380px)] flex-col gap-2", posCls[p])}
            >
              {list.map((t) => {
                const tone = t.tone ?? "info"
                return (
                  <div
                    key={t.id}
                    className="pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-2xl bg-elevated p-4 pl-5 shadow-pop ring-1 ring-line animate-fade-up"
                  >
                    <span className={cn("absolute inset-y-0 left-0 w-1", bar[tone])} />
                    <span className={cn("mt-0.5 [&>svg]:size-5", accent[tone])}>{icons[tone]}</span>
                    <div className="flex-1 text-sm">
                      <p className="font-bold">{t.title}</p>
                      {t.description && <p className="mt-0.5 text-fg-2">{t.description}</p>}
                      {t.action && (
                        <button
                          onClick={() => {
                            t.action?.onClick()
                            dismiss(t.id)
                          }}
                          className="mt-2 text-xs font-bold text-primary-600 hover:underline"
                        >
                          {t.action.label}
                        </button>
                      )}
                    </div>
                    <button onClick={() => dismiss(t.id)} aria-label="Tutup" className="text-fg-3 hover:text-fg">
                      <X className="size-4" />
                    </button>
                  </div>
                )
              })}
            </div>
          )
        })}
      </Portal>
    </ToastCtx.Provider>
  )
}

export const useToast = () => useContext(ToastCtx)
