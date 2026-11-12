import type { ReactNode } from "react"

import { cn } from "@/lib/cn"

export interface TooltipProps {
  content: ReactNode
  side?: "top" | "bottom" | "left" | "right"
  /** `dark` (default) atau `light` (putih ber-bayangan). */
  variant?: "dark" | "light"
  /** Izinkan teks panjang membungkus (default satu baris). */
  wrap?: boolean
  children: ReactNode
  className?: string
}

const pos = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
}
const arrow = {
  top: "top-full left-1/2 -translate-x-1/2 border-t-[inherit]",
  bottom: "bottom-full left-1/2 -translate-x-1/2 rotate-180",
  left: "left-full top-1/2 -translate-y-1/2 -rotate-90",
  right: "right-full top-1/2 -translate-y-1/2 rotate-90",
}

/** Tooltip murni CSS (hover/focus) — tanpa JS, ringan. */
export function Tooltip({ content, side = "top", variant = "dark", wrap, children, className }: TooltipProps) {
  const dark = variant === "dark"
  return (
    <span className={cn("group/tip relative inline-flex", className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          "pointer-events-none absolute z-50 rounded-xl px-3 py-1.5 text-xs font-semibold opacity-0 transition-all duration-150 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100",
          wrap ? "w-max max-w-[220px] whitespace-normal text-center" : "whitespace-nowrap",
          dark ? "bg-fg text-canvas" : "bg-elevated text-fg shadow-pop",
          pos[side],
        )}
      >
        {content}
        <span
          className={cn(
            "absolute size-0 border-[5px] border-transparent",
            arrow[side],
            dark ? "border-t-fg" : "border-t-elevated",
          )}
          style={{ borderTopColor: undefined }}
        />
      </span>
    </span>
  )
}
