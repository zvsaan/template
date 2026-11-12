"use client"

import { useEffect, useId, useRef, useState } from "react"
import { CalendarDays, Clock, X } from "lucide-react"

import { cn } from "@/lib/cn"
import { MiniCalendar } from "../widgets/MiniCalendar"
import { Field, type FieldProps } from "./Field"
import { controlBase } from "./Input"

type FieldBits = Omit<FieldProps, "children" | "htmlFor">
const fmt = (d?: Date) => (d ? d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }) : "")

function usePopover() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("mousedown", onDoc)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDoc)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])
  return { open, setOpen, ref }
}

/* ------------------------------------------------------------- DatePicker */
export interface DatePickerProps extends FieldBits {
  value?: Date
  onChange?: (d: Date | undefined) => void
  placeholder?: string
  minDate?: Date
  maxDate?: Date
  clearable?: boolean
  disabled?: boolean
  shape?: "pill" | "rounded"
  className?: string
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Pilih tanggal",
  minDate,
  maxDate,
  clearable,
  disabled,
  shape = "pill",
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: DatePickerProps) {
  const id = useId()
  const { open, setOpen, ref } = usePopover()
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      htmlFor={id}
      className={className}
    >
      <div ref={ref} className="relative">
        <button
          id={id}
          type="button"
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            controlBase,
            "flex h-11 items-center gap-3 px-4 text-left text-sm",
            shape === "pill" ? "rounded-full" : "rounded-xl",
            !value && "text-fg-3",
            error && "border-danger-500",
          )}
        >
          <CalendarDays className="size-4 text-fg-3" />
          <span className="flex-1">{fmt(value) || placeholder}</span>
          {clearable && value && (
            <span
              role="button"
              aria-label="Kosongkan"
              onClick={(e) => {
                e.stopPropagation()
                onChange?.(undefined)
              }}
              className="rounded-full p-0.5 text-fg-3 hover:bg-surface-2 hover:text-fg"
            >
              <X className="size-3.5" />
            </span>
          )}
        </button>
        {open && (
          <div className="absolute z-50 mt-2 w-[300px] rounded-2xl bg-elevated p-4 shadow-pop ring-1 ring-line animate-fade-up">
            <MiniCalendar
              value={value}
              minDate={minDate}
              maxDate={maxDate}
              onChange={(d) => {
                onChange?.(d)
                setOpen(false)
              }}
            />
            <div className="mt-3 flex justify-between border-t border-line pt-3 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  onChange?.(new Date())
                  setOpen(false)
                }}
                className="text-primary-600 hover:underline"
              >
                Hari ini
              </button>
              <button type="button" onClick={() => setOpen(false)} className="text-fg-3 hover:text-fg">
                Tutup
              </button>
            </div>
          </div>
        )}
      </div>
    </Field>
  )
}

/* -------------------------------------------------------- DateRangePicker */
export interface DateRange {
  from?: Date
  to?: Date
}
export interface DateRangePickerProps extends Omit<DatePickerProps, "value" | "onChange"> {
  value: DateRange
  onChange: (r: DateRange) => void
  /** Preset cepat di sisi kiri. */
  presets?: boolean
}

const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

export function DateRangePicker({
  value,
  onChange,
  placeholder = "Pilih rentang",
  minDate,
  maxDate,
  clearable = true,
  presets = true,
  disabled,
  shape = "pill",
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: DateRangePickerProps) {
  const id = useId()
  const { open, setOpen, ref } = usePopover()
  const [hover, setHover] = useState<Date | undefined>()
  const pick = (d: Date) => {
    if (!value.from || (value.from && value.to)) {
      onChange({ from: d, to: undefined })
      return
    }
    if (d < value.from) onChange({ from: d, to: value.from })
    else onChange({ from: value.from, to: d })
    setOpen(false)
  }
  const today = startOf(new Date())
  const presetList = [
    { label: "Hari ini", r: { from: today, to: today } },
    { label: "7 hari terakhir", r: { from: new Date(today.getTime() - 6 * 864e5), to: today } },
    { label: "30 hari terakhir", r: { from: new Date(today.getTime() - 29 * 864e5), to: today } },
    {
      label: "Bulan ini",
      r: {
        from: new Date(today.getFullYear(), today.getMonth(), 1),
        to: new Date(today.getFullYear(), today.getMonth() + 1, 0),
      },
    },
    {
      label: "Bulan lalu",
      r: {
        from: new Date(today.getFullYear(), today.getMonth() - 1, 1),
        to: new Date(today.getFullYear(), today.getMonth(), 0),
      },
    },
  ]
  const text = value.from ? `${fmt(value.from)} - ${value.to ? fmt(value.to) : "..."}` : ""
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      htmlFor={id}
      className={className}
    >
      <div ref={ref} className="relative">
        <button
          id={id}
          type="button"
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            controlBase,
            "flex h-11 items-center gap-3 px-4 text-left text-sm",
            shape === "pill" ? "rounded-full" : "rounded-xl",
            !text && "text-fg-3",
            error && "border-danger-500",
          )}
        >
          <CalendarDays className="size-4 text-fg-3" />
          <span className="flex-1">{text || placeholder}</span>
          {clearable && value.from && (
            <span
              role="button"
              aria-label="Kosongkan"
              onClick={(e) => {
                e.stopPropagation()
                onChange({})
              }}
              className="rounded-full p-0.5 text-fg-3 hover:bg-surface-2 hover:text-fg"
            >
              <X className="size-3.5" />
            </span>
          )}
        </button>
        {open && (
          <div className="absolute z-50 mt-2 flex w-max rounded-2xl bg-elevated shadow-pop ring-1 ring-line animate-fade-up">
            {presets && (
              <div className="flex w-40 flex-col gap-0.5 border-r border-line p-2">
                {presetList.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      onChange(p.r)
                      setOpen(false)
                    }}
                    className="rounded-xl px-3 py-2 text-left text-sm text-fg-2 hover:bg-surface-2 hover:text-fg"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}
            <div className="w-[300px] p-4">
              <MiniCalendar
                value={value.from}
                rangeEnd={value.to ?? hover}
                minDate={minDate}
                maxDate={maxDate}
                onChange={pick}
                onHover={setHover}
              />
              <p className="mt-3 border-t border-line pt-3 text-xs text-fg-3">
                {value.from && !value.to ? "Pilih tanggal akhir" : "Pilih tanggal mulai"}
              </p>
            </div>
          </div>
        )}
      </div>
    </Field>
  )
}

/* ------------------------------------------------------------- TimePicker */
export interface TimePickerProps extends FieldBits {
  /** "HH:mm" */
  value?: string
  onChange?: (v: string) => void
  minuteStep?: number
  placeholder?: string
  disabled?: boolean
  shape?: "pill" | "rounded"
  className?: string
}

export function TimePicker({
  value,
  onChange,
  minuteStep = 5,
  placeholder = "Pilih jam",
  disabled,
  shape = "pill",
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: TimePickerProps) {
  const id = useId()
  const { open, setOpen, ref } = usePopover()
  const [h, m] = (value ?? "").split(":").map((x) => (x === "" ? NaN : Number(x)))
  const hours = Array.from({ length: 24 }, (_, i) => i)
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => i * minuteStep)
  const set = (hh = isNaN(h) ? 0 : h, mm = isNaN(m) ? 0 : m) =>
    onChange?.(`${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`)
  const col = "flex h-52 w-16 flex-col overflow-y-auto scrollbar-none"
  const item = (active: boolean) =>
    cn(
      "shrink-0 rounded-lg py-1.5 text-center text-sm font-medium",
      active ? "bg-brand-gradient text-white" : "text-fg-2 hover:bg-surface-2",
    )
  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      htmlFor={id}
      className={className}
    >
      <div ref={ref} className="relative">
        <button
          id={id}
          type="button"
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            controlBase,
            "flex h-11 items-center gap-3 px-4 text-left text-sm tabular-nums",
            shape === "pill" ? "rounded-full" : "rounded-xl",
            !value && "text-fg-3",
            error && "border-danger-500",
          )}
        >
          <Clock className="size-4 text-fg-3" />
          <span className="flex-1">{value || placeholder}</span>
        </button>
        {open && (
          <div className="absolute z-50 mt-2 rounded-2xl bg-elevated p-3 shadow-pop ring-1 ring-line animate-fade-up">
            <div className="flex gap-2">
              <div className={col}>
                {hours.map((x) => (
                  <button key={x} type="button" onClick={() => set(x, undefined)} className={item(x === h)}>
                    {String(x).padStart(2, "0")}
                  </button>
                ))}
              </div>
              <div className={col}>
                {minutes.map((x) => (
                  <button key={x} type="button" onClick={() => set(undefined, x)} className={item(x === m)}>
                    {String(x).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 flex justify-between border-t border-line pt-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  const n = new Date()
                  set(n.getHours(), (Math.round(n.getMinutes() / minuteStep) * minuteStep) % 60)
                  setOpen(false)
                }}
                className="text-primary-600 hover:underline"
              >
                Sekarang
              </button>
              <button type="button" onClick={() => setOpen(false)} className="text-fg-3 hover:text-fg">
                Selesai
              </button>
            </div>
          </div>
        )}
      </div>
    </Field>
  )
}
