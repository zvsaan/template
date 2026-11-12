"use client"

import { useState } from "react"
import { Star } from "lucide-react"

import { cn } from "@/lib/cn"

export interface RatingProps {
  value: number
  onChange?: (v: number) => void
  max?: number
  size?: "sm" | "md" | "lg"
  readOnly?: boolean
  /** Izinkan setengah bintang (klik sisi kiri bintang). */
  allowHalf?: boolean
  /** Warna bintang aktif (class Tailwind). */
  color?: string
  /** Tampilkan angka di kanan. */
  showValue?: boolean
  className?: string
}

export function Rating({
  value,
  onChange,
  max = 5,
  size = "md",
  readOnly,
  allowHalf,
  color = "fill-warning-500 text-warning-500",
  showValue,
  className,
}: RatingProps) {
  const [hover, setHover] = useState<number | null>(null)
  const s = { sm: "size-4", md: "size-5", lg: "size-7" }[size]
  const shown = hover ?? value
  const pick = (e: React.MouseEvent<HTMLButtonElement>, n: number) => {
    if (!allowHalf) return n
    const r = e.currentTarget.getBoundingClientRect()
    return e.clientX - r.left < r.width / 2 ? n - 0.5 : n
  }
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <div className="inline-flex items-center gap-0.5" onMouseLeave={() => setHover(null)}>
        {Array.from({ length: max }, (_, i) => i + 1).map((n) => {
          const fill = Math.max(0, Math.min(1, shown - (n - 1)))
          return (
            <button
              key={n}
              type="button"
              disabled={readOnly}
              aria-label={`${n} bintang`}
              onMouseMove={(e) => !readOnly && setHover(pick(e, n))}
              onClick={(e) => onChange?.(pick(e, n))}
              className={cn(
                "relative transition-transform focus-ring rounded",
                !readOnly && "hover:scale-110 cursor-pointer",
                readOnly && "cursor-default",
              )}
            >
              <Star className={cn(s, "text-line-strong")} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className={cn(s, color)} />
              </span>
            </button>
          )
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-fg-2">
          {shown.toFixed(allowHalf ? 1 : 0)}/{max}
        </span>
      )}
    </div>
  )
}
