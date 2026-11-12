import { Check } from "lucide-react"

import { cn } from "@/lib/cn"

export interface Step {
  label: string
  description?: string
  icon?: React.ReactNode
}

export interface StepperProps {
  steps: Step[]
  /** Index langkah aktif (0-based). */
  current: number
  orientation?: "horizontal" | "vertical"
  /** Klik langkah (mis. kembali ke langkah sebelumnya). */
  onStepClick?: (index: number) => void
  className?: string
}

export function Stepper({ steps, current, orientation = "horizontal", onStepClick, className }: StepperProps) {
  const horizontal = orientation === "horizontal"
  return (
    <ol className={cn("flex", horizontal ? "items-start" : "flex-col gap-6", className)}>
      {steps.map((s, i) => {
        const done = i < current,
          active = i === current
        return (
          <li
            key={i}
            className={cn("relative flex", horizontal ? "flex-1 flex-col items-center text-center" : "gap-4")}
          >
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "absolute bg-line",
                  horizontal ? "left-1/2 top-[18px] h-0.5 w-full" : "left-[18px] top-9 h-full w-0.5",
                  done && "bg-primary-500",
                )}
              />
            )}
            <button
              type="button"
              disabled={!onStepClick}
              onClick={() => onStepClick?.(i)}
              className={cn(
                "relative z-10 inline-flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-all [&>svg]:size-4",
                onStepClick && "cursor-pointer hover:scale-105",
                done
                  ? "border-transparent bg-brand-gradient text-white shadow-[0_8px_20px_-8px_rgb(59_108_255/0.9)]"
                  : active
                    ? "border-primary-500 bg-surface text-primary-600 ring-4 ring-primary-500/15"
                    : "border-line-strong bg-surface text-fg-3",
              )}
            >
              {done ? <Check strokeWidth={3} /> : (s.icon ?? i + 1)}
            </button>
            <div className={cn(horizontal ? "mt-2 px-2" : "pt-1")}>
              <p className={cn("text-sm font-semibold", active ? "text-primary-600" : done ? "text-fg" : "text-fg-3")}>
                {s.label}
              </p>
              {s.description && <p className="text-xs text-fg-3">{s.description}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
