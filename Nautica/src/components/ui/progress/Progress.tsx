import { cn } from "@/lib/cn"

export type ProgressTone = "primary" | "accent" | "success" | "warning" | "danger" | "info"
const bar: Record<ProgressTone, string> = {
  primary: "bg-brand-gradient",
  accent: "bg-gradient-to-r from-accent-400 to-info-500",
  success: "bg-success-500",
  warning: "bg-warning-500",
  danger: "bg-danger-500",
  info: "bg-info-500",
}
const stroke: Record<ProgressTone, string> = {
  primary: "stroke-primary-500",
  accent: "stroke-accent-400",
  success: "stroke-success-500",
  warning: "stroke-warning-500",
  danger: "stroke-danger-500",
  info: "stroke-info-500",
}

export interface ProgressProps {
  value: number
  tone?: ProgressTone
  size?: "xs" | "sm" | "md" | "lg"
  label?: string
  showValue?: boolean
  /** Garis-garis diagonal bergerak. */
  striped?: boolean
  /** Tanpa nilai pasti — animasi bolak-balik. */
  indeterminate?: boolean
  /** Nilai ditampilkan di dalam bar (butuh size lg). */
  inside?: boolean
  className?: string
}

export function Progress({
  value,
  tone = "primary",
  size = "md",
  label,
  showValue,
  striped,
  indeterminate,
  inside,
  className,
}: ProgressProps) {
  const v = Math.max(0, Math.min(100, value))
  const h = { xs: "h-1", sm: "h-1.5", md: "h-2.5", lg: "h-5" }[size]
  return (
    <div className={cn("w-full", className)}>
      {(label || (showValue && !inside)) && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
          <span className="text-fg-2">{label}</span>
          {showValue && !inside && <span className="text-fg">{v}%</span>}
        </div>
      )}
      <div className={cn("relative w-full overflow-hidden rounded-full bg-surface-2", h)}>
        <div
          className={cn(
            "flex h-full items-center justify-end rounded-full pr-2 text-[10px] font-bold text-white transition-all duration-500",
            bar[tone],
            striped &&
              "bg-[length:1rem_1rem] bg-[linear-gradient(45deg,rgba(255,255,255,.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.2)_50%,rgba(255,255,255,.2)_75%,transparent_75%)] animate-[progress-stripes_1s_linear_infinite]",
            indeterminate && "absolute w-1/3 animate-[progress-indeterminate_1.4s_ease-in-out_infinite]",
          )}
          style={indeterminate ? undefined : { width: `${v}%` }}
        >
          {inside && size === "lg" && !indeterminate && v >= 12 && `${v}%`}
        </div>
      </div>
    </div>
  )
}

export interface ProgressRingProps {
  value: number
  size?: number
  strokeWidth?: number
  tone?: ProgressTone
  children?: React.ReactNode
  className?: string
}

/** Lingkaran progres. */
export function ProgressRing({
  value,
  size = 72,
  strokeWidth = 7,
  tone = "primary",
  children,
  className,
}: ProgressRingProps) {
  const v = Math.max(0, Math.min(100, value))
  const r = (size - strokeWidth) / 2
  const c = 2 * Math.PI * r
  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={strokeWidth} className="fill-none stroke-surface-2" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className={cn("fill-none transition-all duration-700", stroke[tone])}
          strokeDasharray={c}
          strokeDashoffset={c - (v / 100) * c}
        />
      </svg>
      <span className="absolute text-sm font-extrabold">{children ?? `${v}%`}</span>
    </div>
  )
}

/** Beberapa segmen dalam satu bar (mis. komposisi storage). */
export function StackedProgress({
  segments,
  size = "md",
  className,
}: {
  segments: { value: number; tone?: ProgressTone; label?: string }[]
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const h = { sm: "h-1.5", md: "h-2.5", lg: "h-4" }[size]
  return (
    <div className={className}>
      <div className={cn("flex w-full overflow-hidden rounded-full bg-surface-2", h)}>
        {segments.map((s, i) => (
          <div
            key={i}
            className={cn("h-full first:rounded-l-full last:rounded-r-full", bar[s.tone ?? "primary"])}
            style={{ width: `${s.value}%` }}
            title={s.label}
          />
        ))}
      </div>
      {segments.some((s) => s.label) && (
        <div className="mt-2 flex flex-wrap gap-3 text-xs text-fg-2">
          {segments.map(
            (s, i) =>
              s.label && (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <span className={cn("size-2 rounded-full", bar[s.tone ?? "primary"])} />
                  {s.label} {s.value}%
                </span>
              ),
          )}
        </div>
      )}
    </div>
  )
}
