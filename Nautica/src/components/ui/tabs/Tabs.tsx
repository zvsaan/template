"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

import { cn } from "@/lib/cn"

export type TabsVariant = "pill" | "underline" | "segmented" | "boxed"
export type TabsSize = "sm" | "md"

interface Ctx {
  value: string
  setValue: (v: string) => void
  variant: TabsVariant
  size: TabsSize
  fullWidth?: boolean
}
const TabsCtx = createContext<Ctx | null>(null)

export interface TabsProps {
  defaultValue: string
  value?: string
  onValueChange?: (v: string) => void
  variant?: TabsVariant
  size?: TabsSize
  /** Tab memenuhi lebar kontainer. */
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

export function Tabs({
  defaultValue,
  value,
  onValueChange,
  variant = "pill",
  size = "md",
  fullWidth,
  className,
  children,
}: TabsProps) {
  const [inner, setInner] = useState(defaultValue)
  const current = value ?? inner
  const setValue = (v: string) => {
    setInner(v)
    onValueChange?.(v)
  }
  return (
    <TabsCtx.Provider value={{ value: current, setValue, variant, size, fullWidth }}>
      <div className={className}>{children}</div>
    </TabsCtx.Provider>
  )
}

const listStyles: Record<TabsVariant, string> = {
  pill: "inline-flex gap-1 rounded-full bg-surface-2 p-1",
  underline: "flex gap-6 border-b border-line",
  segmented: "inline-flex gap-1 rounded-xl bg-surface-2 p-1",
  boxed: "inline-flex gap-1 rounded-2xl bg-surface p-1.5 shadow-soft",
}

export function TabsList({ className, children }: { className?: string; children: ReactNode }) {
  const { variant, fullWidth } = useContext(TabsCtx)!
  // Navigasi keyboard: ← → Home End berpindah & mengaktifkan tab (pola WAI-ARIA)
  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const tabs = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')]
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement)
    if (i < 0) return
    const next =
      e.key === "ArrowRight"
        ? (i + 1) % tabs.length
        : e.key === "ArrowLeft"
          ? (i - 1 + tabs.length) % tabs.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? tabs.length - 1
              : -1
    if (next < 0) return
    e.preventDefault()
    tabs[next].focus()
    tabs[next].click()
  }
  return (
    <div
      role="tablist"
      onKeyDown={onKey}
      className={cn(listStyles[variant], fullWidth && "flex w-full [&>*]:flex-1", className)}
    >
      {children}
    </div>
  )
}

export interface TabsTriggerProps {
  value: string
  children: ReactNode
  icon?: ReactNode
  /** Angka kecil di kanan label. */
  count?: number
  disabled?: boolean
  className?: string
}

export function TabsTrigger({ value, children, icon, count, disabled, className }: TabsTriggerProps) {
  const ctx = useContext(TabsCtx)!
  const active = ctx.value === value
  const h = ctx.size === "sm" ? "h-8 px-3 text-xs" : "h-9 px-4 text-sm"
  const styles: Record<TabsVariant, string> = {
    pill: cn(
      "rounded-full font-semibold transition-all",
      h,
      active ? "bg-brand-gradient text-white shadow-[0_8px_20px_-8px_rgb(59_108_255/0.9)]" : "text-fg-2 hover:text-fg",
    ),
    underline: cn(
      "-mb-px border-b-2 pb-3 font-semibold transition-colors",
      ctx.size === "sm" ? "text-xs" : "text-sm",
      active ? "border-primary-500 text-primary-600" : "border-transparent text-fg-2 hover:text-fg",
    ),
    segmented: cn(
      "rounded-lg font-semibold transition-all",
      h,
      active ? "bg-surface text-fg shadow-soft" : "text-fg-2 hover:text-fg",
    ),
    boxed: cn(
      "rounded-xl font-semibold transition-all",
      h,
      active
        ? "bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300"
        : "text-fg-2 hover:bg-surface-2",
    ),
  }
  return (
    <button
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      disabled={disabled}
      onClick={() => ctx.setValue(value)}
      className={cn(
        "inline-flex items-center justify-center gap-2 focus-ring disabled:opacity-40 disabled:pointer-events-none [&>svg]:size-4",
        styles[ctx.variant],
        className,
      )}
    >
      {icon}
      {children}
      {count !== undefined && (
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
            active && ctx.variant === "pill"
              ? "bg-white/25 text-white"
              : "bg-primary-50 text-primary-600 dark:bg-primary-500/20 dark:text-primary-300",
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
}

export function TabsContent({
  value,
  children,
  className,
}: {
  value: string
  children: ReactNode
  className?: string
}) {
  const ctx = useContext(TabsCtx)!
  if (ctx.value !== value) return null
  return (
    <div role="tabpanel" className={cn("mt-4 animate-fade-up", className)}>
      {children}
    </div>
  )
}
