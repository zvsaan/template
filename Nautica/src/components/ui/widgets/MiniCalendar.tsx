"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/cn"
import { DAYS_SHORT, MONTHS } from "@/lib/date"

export interface MiniCalendarProps {
  value?: Date
  onChange?: (d: Date) => void
  /** Untuk mode rentang: tanggal akhir (atau yang sedang di-hover). */
  rangeEnd?: Date
  onHover?: (d: Date | undefined) => void
  minDate?: Date
  maxDate?: Date
  /** Tanggal (ISO `YYYY-MM-DD`) yang diberi titik penanda event. */
  marked?: string[]
  className?: string
}

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()

/** Kalender bulanan kecil — mendukung tanggal tunggal, rentang, min/max, dan penanda event. */
export function MiniCalendar({
  value,
  onChange,
  rangeEnd,
  onHover,
  minDate,
  maxDate,
  marked = [],
  className,
}: MiniCalendarProps) {
  const today = new Date()
  const [cursor, setCursor] = useState(new Date((value ?? today).getFullYear(), (value ?? today).getMonth(), 1))
  const [view, setView] = useState<"days" | "months" | "years">("days")
  const first = cursor.getDay()
  const days = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()
  const cells: (Date | null)[] = [
    ...Array(first).fill(null),
    ...Array.from({ length: days }, (_, i) => new Date(cursor.getFullYear(), cursor.getMonth(), i + 1)),
  ]
  const marks = new Set(marked)
  const lo = value && rangeEnd ? Math.min(day(value), day(rangeEnd)) : undefined
  const hi = value && rangeEnd ? Math.max(day(value), day(rangeEnd)) : undefined
  const disabled = (d: Date) => (minDate && day(d) < day(minDate)) || (maxDate && day(d) > day(maxDate))
  const yearBase = Math.floor(cursor.getFullYear() / 12) * 12

  return (
    <div className={cn("w-full", className)}>
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setView(view === "days" ? "months" : "years")}
          className="rounded-lg px-1 text-base font-extrabold hover:bg-surface-2"
        >
          {view === "days" ? (
            <>
              {MONTHS[cursor.getMonth()]} <span className="font-semibold text-fg-3">{cursor.getFullYear()}</span>
            </>
          ) : view === "months" ? (
            cursor.getFullYear()
          ) : (
            `${yearBase}–${yearBase + 11}`
          )}
        </button>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="Sebelumnya"
            onClick={() =>
              setCursor(
                view === "days"
                  ? new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1)
                  : view === "months"
                    ? new Date(cursor.getFullYear() - 1, cursor.getMonth(), 1)
                    : new Date(cursor.getFullYear() - 12, cursor.getMonth(), 1),
              )
            }
            className="rounded-full p-1.5 text-fg-2 hover:bg-surface-2"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Berikutnya"
            onClick={() =>
              setCursor(
                view === "days"
                  ? new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)
                  : view === "months"
                    ? new Date(cursor.getFullYear() + 1, cursor.getMonth(), 1)
                    : new Date(cursor.getFullYear() + 12, cursor.getMonth(), 1),
              )
            }
            className="rounded-full p-1.5 text-fg-2 hover:bg-surface-2"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {view === "months" && (
        <div className="grid grid-cols-3 gap-1">
          {MONTHS.map((m, i) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setCursor(new Date(cursor.getFullYear(), i, 1))
                setView("days")
              }}
              className={cn(
                "rounded-xl py-2.5 text-sm font-semibold hover:bg-surface-2",
                i === cursor.getMonth() && "bg-primary-50 text-primary-600 dark:bg-primary-500/15",
              )}
            >
              {m.slice(0, 3)}
            </button>
          ))}
        </div>
      )}
      {view === "years" && (
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }, (_, i) => yearBase + i).map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => {
                setCursor(new Date(y, cursor.getMonth(), 1))
                setView("months")
              }}
              className={cn(
                "rounded-xl py-2.5 text-sm font-semibold hover:bg-surface-2",
                y === cursor.getFullYear() && "bg-primary-50 text-primary-600 dark:bg-primary-500/15",
              )}
            >
              {y}
            </button>
          ))}
        </div>
      )}
      {view === "days" && (
        <div className="grid grid-cols-7 gap-y-1 text-center" onMouseLeave={() => onHover?.(undefined)}>
          {DAYS_SHORT.map((d, i) => (
            <span
              key={d}
              className={cn("py-1 text-[11px] font-bold uppercase text-fg-3", i === 0 && "text-danger-500")}
            >
              {d}
            </span>
          ))}
          {cells.map((d, i) => {
            if (!d) return <span key={`b${i}`} />
            const t = day(d)
            const isToday = iso(d) === iso(today)
            const selected = (value && iso(d) === iso(value)) || (rangeEnd && iso(d) === iso(rangeEnd))
            const inRange = lo !== undefined && hi !== undefined && t > lo && t < hi
            const off = disabled(d)
            return (
              <span
                key={i}
                className={cn(
                  "flex justify-center",
                  inRange && "bg-primary-50 dark:bg-primary-500/10",
                  selected &&
                    lo !== undefined &&
                    hi !== undefined &&
                    lo !== hi &&
                    (t === lo
                      ? "rounded-l-full bg-primary-50 dark:bg-primary-500/10"
                      : t === hi
                        ? "rounded-r-full bg-primary-50 dark:bg-primary-500/10"
                        : ""),
                )}
              >
                <button
                  type="button"
                  disabled={off}
                  onClick={() => onChange?.(d)}
                  onMouseEnter={() => onHover?.(d)}
                  className={cn(
                    "relative flex size-9 items-center justify-center rounded-full text-sm font-semibold transition-colors focus-ring",
                    off
                      ? "text-fg-3/40 cursor-not-allowed"
                      : selected
                        ? "bg-brand-gradient text-white shadow-[0_8px_20px_-8px_rgb(59_108_255/0.9)]"
                        : isToday
                          ? "bg-accent-50 text-accent-600 dark:bg-accent-500/20"
                          : "text-fg-2 hover:bg-surface-2",
                    d.getDay() === 0 && !selected && !off && "text-danger-500",
                  )}
                >
                  {d.getDate()}
                  {marks.has(iso(d)) && (
                    <span
                      className={cn("absolute bottom-1 size-1 rounded-full", selected ? "bg-white" : "bg-primary-500")}
                    />
                  )}
                </button>
              </span>
            )
          })}
        </div>
      )}
    </div>
  )
}
