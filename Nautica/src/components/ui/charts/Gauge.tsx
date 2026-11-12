import type { ReactNode } from "react"

import { cn } from "@/lib/cn"

export interface GaugeProps {
  value: number
  size?: number
  strokeWidth?: number
  color?: string
  children?: ReactNode
  className?: string
}

/** Gauge setengah lingkaran seperti "Monthly Target 75.55%". */
export function Gauge({
  value,
  size = 260,
  strokeWidth = 18,
  color = "var(--color-primary-500)",
  children,
  className,
}: GaugeProps) {
  const v = Math.max(0, Math.min(100, value))
  const r = (size - strokeWidth) / 2
  const cy = size / 2
  const half = Math.PI * r
  const d = `M ${strokeWidth / 2} ${cy} A ${r} ${r} 0 0 1 ${size - strokeWidth / 2} ${cy}`
  return (
    <div className={cn("relative mx-auto", className)} style={{ width: size, height: size / 2 + strokeWidth }}>
      <svg width={size} height={size / 2 + strokeWidth} viewBox={`0 0 ${size} ${size / 2 + strokeWidth}`}>
        <path d={d} fill="none" strokeWidth={strokeWidth} strokeLinecap="round" className="stroke-surface-2" />
        <path
          d={d}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          stroke={color}
          strokeDasharray={half}
          strokeDashoffset={half - (v / 100) * half}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
        {children ?? <span className="text-3xl font-bold">{v}%</span>}
      </div>
    </div>
  )
}

export interface RadialBarProps {
  items: { name: string; value: number; color?: string }[]
  size?: number
  className?: string
}

/** Beberapa ring konsentris (radial bar). */
export function RadialBar({ items, size = 180, className }: RadialBarProps) {
  const palette = [
    "var(--color-primary-500)",
    "var(--color-accent-400)",
    "var(--color-success-500)",
    "var(--color-warning-500)",
  ]
  const sw = 12,
    gap = 6
  return (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {items.map((it, i) => {
          const r = size / 2 - sw / 2 - i * (sw + gap)
          const c = 2 * Math.PI * r
          return (
            <g key={it.name}>
              <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={sw} className="fill-none stroke-surface-2" />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={r}
                strokeWidth={sw}
                strokeLinecap="round"
                stroke={it.color ?? palette[i % palette.length]}
                className="fill-none transition-all duration-700"
                strokeDasharray={c}
                strokeDashoffset={c - (Math.min(100, it.value) / 100) * c}
              />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
