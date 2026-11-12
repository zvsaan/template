"use client"

import { useState, type ReactNode } from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/cn"

export interface AccordionItem {
  id: string
  title: ReactNode
  content: ReactNode
  icon?: ReactNode
}

export interface AccordionProps {
  items: AccordionItem[]
  /** Boleh buka banyak sekaligus. */
  multiple?: boolean
  defaultOpen?: string[]
  /** `separated` = tiap item kartu sendiri; `bordered` = satu kotak; `plain` = tanpa kotak. */
  variant?: "bordered" | "separated" | "plain"
  className?: string
}

export function Accordion({ items, multiple, defaultOpen = [], variant = "bordered", className }: AccordionProps) {
  const [open, setOpen] = useState<string[]>(defaultOpen)
  const toggle = (id: string) =>
    setOpen((s) => (s.includes(id) ? s.filter((x) => x !== id) : multiple ? [...s, id] : [id]))
  return (
    <div
      className={cn(
        variant === "bordered" && "divide-y divide-line rounded-[var(--radius-card)] border border-line bg-surface",
        variant === "separated" && "flex flex-col gap-3",
        className,
      )}
    >
      {items.map((it) => {
        const isOpen = open.includes(it.id)
        return (
          <div
            key={it.id}
            className={cn(
              variant === "separated" && "card-base",
              variant === "plain" && "border-b border-line last:border-0",
            )}
          >
            <button
              onClick={() => toggle(it.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-3 px-5 py-4 text-left text-sm font-semibold transition-colors hover:bg-surface-2/60 focus-ring rounded-[inherit]"
            >
              {it.icon && <span className="text-primary-500 [&>svg]:size-5">{it.icon}</span>}
              <span className="flex-1">{it.title}</span>
              <ChevronDown className={cn("size-5 text-fg-3 transition-transform", isOpen && "rotate-180")} />
            </button>
            {isOpen && <div className="px-5 pb-5 text-sm text-fg-2 animate-fade-up">{it.content}</div>}
          </div>
        )
      })}
    </div>
  )
}
