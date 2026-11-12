"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  DAYS_ID,
  MONTHS_ID,
  MONTHS_SHORT_ID,
  formatDate,
  formatMonth,
  getCalendarDays,
  isBetween,
  isSameDay,
  isSameMonth,
  orderRange,
  startOfDay,
} from "./dateUtils";
import InputLabel from "@/components/ui/input/InputLabel";

type DatePickerMode = "single" | "range" | "month" | "time";
type PickerView = "days" | "months" | "years";

export type DateRange = { start: Date | null; end: Date | null };

interface DatePickerProps {
  mode?: DatePickerMode;
  value?: Date | DateRange | string | null;
  label?: string;
  labelInfo?: React.ReactNode;
  labelInfoPlacement?: "top" | "bottom" | "left" | "right";
  hint?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
  onChange?: (value: Date | DateRange | string | null) => void;
}

const CalendarIcon = () => (
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
const ClockIcon = () => (
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const navBtn =
  "flex h-8 w-8 items-center justify-center rounded-lg text-(--text-caption) transition-colors hover:bg-(--surface-muted) hover:text-(--text-heading)";

const YEARS_PER_PAGE = 12;
const sameDateValue = (left: Date | null, right: Date | null) =>
  left?.getTime() === right?.getTime();

const DatePicker: React.FC<DatePickerProps> = ({
  mode = "single",
  value,
  label,
  labelInfo,
  labelInfoPlacement,
  hint,
  placeholder,
  disabled = false,
  error = false,
  minDate,
  maxDate,
  className = "",
  onChange,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  // Sub-view di dalam kalender: hari → bulan → tahun
  const [view, setView] = useState<PickerView>(mode === "month" ? "months" : "days");

  const [single, setSingle] = useState<Date | null>(value instanceof Date ? value : null);
  const [range, setRange] = useState<DateRange>(
    value && typeof value === "object" && "start" in value ? value : { start: null, end: null }
  );
  const [time, setTime] = useState<string>(typeof value === "string" ? value : "");

  const [viewYear, setViewYear] = useState((single ?? range.start ?? new Date()).getFullYear());
  const [viewMonth, setViewMonth] = useState((single ?? range.start ?? new Date()).getMonth());
  // Halaman awal grid tahun
  const [yearPageStart, setYearPageStart] = useState(
    Math.floor((single ?? new Date()).getFullYear() / YEARS_PER_PAGE) * YEARS_PER_PAGE
  );

  /* Nilai draft kalender memang perlu mengikuti perubahan value dari parent. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (mode === "single" || mode === "month") {
      const nextSingle = value instanceof Date ? value : null;
      setSingle((current) => (sameDateValue(current, nextSingle) ? current : nextSingle));
      if (nextSingle) {
        setViewYear((current) => (current === nextSingle.getFullYear() ? current : nextSingle.getFullYear()));
        setViewMonth((current) => (current === nextSingle.getMonth() ? current : nextSingle.getMonth()));
        const nextYearPageStart = Math.floor(nextSingle.getFullYear() / YEARS_PER_PAGE) * YEARS_PER_PAGE;
        setYearPageStart((current) => (current === nextYearPageStart ? current : nextYearPageStart));
      }
    }
    if (mode === "range") {
      const nextRange = value && typeof value === "object" && "start" in value ? value : { start: null, end: null };
      setRange((current) =>
        sameDateValue(current.start, nextRange.start) && sameDateValue(current.end, nextRange.end)
          ? current
          : nextRange,
      );
    }
    if (mode === "time") {
      const nextTime = typeof value === "string" ? value : "";
      setTime((current) => (current === nextTime ? current : nextTime));
    }
  }, [mode, value]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Panel kalender dirender lewat portal ke <body> dengan posisi `fixed`,
  // sama seperti dropdown Select. Kalau tetap `absolute` di dalam induknya,
  // panel ikut terpotong oleh wadah ber-scroll (mis. isi ModalDialog) dan
  // memunculkan scroll menyamping — kalendernya tidak bisa dipakai di modal.
  const pemicuRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [posisi, setPosisi] = useState<{ top: number; left: number; lebarPemicu: number } | null>(null);

  const hitungPosisi = useCallback(() => {
    const el = pemicuRef.current;
    if (!el || typeof window === "undefined") return;
    const r = el.getBoundingClientRect();
    const tinggiPanel = panelRef.current?.offsetHeight ?? 360;
    const lebarPanel = panelRef.current?.offsetWidth ?? 320;
    const muatDiBawah = window.innerHeight - r.bottom - 8 >= tinggiPanel;
    const top = muatDiBawah || r.top < tinggiPanel ? r.bottom + 4 : r.top - tinggiPanel - 4;
    const left = Math.max(8, Math.min(r.left, window.innerWidth - lebarPanel - 8));
    setPosisi({ top, left, lebarPemicu: r.width });
  }, []);

  useEffect(() => {
    if (!open) return;
    hitungPosisi();
    // Ukur ulang setelah panel tergambar (tinggi/lebar sebenarnya baru diketahui).
    const raf = requestAnimationFrame(hitungPosisi);
    window.addEventListener("resize", hitungPosisi);
    window.addEventListener("scroll", hitungPosisi, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", hitungPosisi);
      window.removeEventListener("scroll", hitungPosisi, true);
    };
  }, [open, view, hitungPosisi]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const t = e.target as Node;
      if (ref.current?.contains(t) || panelRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /** Bungkus panel: portal ke <body>, posisi fixed di bawah/atas pemicu. */
  const panel = (lebar: "pemicu" | number, isi: React.ReactNode) =>
    posisi && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={panelRef}
            style={{ position: "fixed", top: posisi.top, left: posisi.left, width: lebar === "pemicu" ? posisi.lebarPemicu : lebar }}
            className="z-[100010] max-w-[calc(100vw-16px)] rounded-xl border border-gray-200 bg-(--surface-popover) p-3 shadow-theme-xl animate-dropdown dark:border-brand-500/25"
          >
            {isi}
          </div>,
          document.body,
        )
      : null;

  const isDisabledDate = (d: Date) => {
    if (minDate && startOfDay(d) < startOfDay(minDate)) return true;
    if (maxDate && startOfDay(d) > startOfDay(maxDate)) return true;
    return false;
  };

  const toggleOpen = () => {
    if (disabled) return;
    if (open) {
      setOpen(false);
      return;
    }
    // Lupakan posisi lama supaya panel tidak berkedip di tempat sebelumnya.
    setPosisi(null);
    setView(mode === "month" ? "months" : "days");
    setOpen(true);
  };

  const days = useMemo(() => getCalendarDays(viewYear, viewMonth), [viewYear, viewMonth]);

  const prevMonth = () => {
    setViewMonth((m) => (m === 0 ? 11 : m - 1));
    if (viewMonth === 0) setViewYear((y) => y - 1);
  };
  const nextMonth = () => {
    setViewMonth((m) => (m === 11 ? 0 : m + 1));
    if (viewMonth === 11) setViewYear((y) => y + 1);
  };

  const displayValue = () => {
    if (mode === "single") return formatDate(single);
    if (mode === "month") return single ? formatMonth(single) : "";
    if (mode === "time") return time;
    if (mode === "range") {
      const [s2, e2] = orderRange(range.start, range.end);
      if (s2 && e2) return `${formatDate(s2)}  →  ${formatDate(e2)}`;
      if (s2) return `${formatDate(s2)}  →  ...`;
      return "";
    }
    return "";
  };

  const handleDayClick = (d: Date) => {
    if (isDisabledDate(d)) return;
    if (mode === "single") {
      setSingle(d);
      onChange?.(d);
      setOpen(false);
    } else if (mode === "range") {
      if (!range.start || (range.start && range.end)) {
        setRange({ start: d, end: null });
        onChange?.({ start: d, end: null });
      } else {
        const [s2, e2] = orderRange(range.start, d);
        setRange({ start: s2, end: e2 });
        onChange?.({ start: s2, end: e2 });
        setOpen(false);
      }
    }
  };

  // Klik bulan: kalau mode month → langsung pilih; selain itu → ganti viewMonth lalu balik ke grid hari
  const handleMonthPick = (monthIdx: number) => {
    if (mode === "month") {
      const d = new Date(viewYear, monthIdx, 1);
      setSingle(d);
      onChange?.(d);
      setOpen(false);
      return;
    }
    setViewMonth(monthIdx);
    setView("days");
  };

  // Klik tahun: set tahun. Mode month → tetap di pilih bulan. Lainnya → lanjut ke pilih bulan.
  const handleYearPick = (year: number) => {
    setViewYear(year);
    setView("months");
  };

  const handleTimeChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setTime(ev.target.value);
    onChange?.(ev.target.value);
  };

  const [s, e] = orderRange(range.start, range.end);
  const isCalendarMode = mode === "single" || mode === "range";

  return (
    <div className={`${open ? "relative z-60" : "relative"} ${className}`} ref={ref}>
      {label && <InputLabel label={label} tooltip={labelInfo} tooltipPlacement={labelInfoPlacement} />}
      <div className="relative">
        <button
          ref={pemicuRef}
          type="button"
          disabled={disabled}
          onClick={toggleOpen}
          className={[
            "flex h-11 w-full items-center justify-between gap-2 rounded-lg border bg-white/70 px-4 text-sm shadow-theme-xs transition dark:bg-white/4",
            disabled ? "cursor-not-allowed bg-(--color-disabled-bg)" : "",
            error
              ? "border-red-500 dark:border-rose-500/60"
              : open
              ? "border-(--color-primary) ring-3 ring-(--color-primary)/15 dark:border-(--color-primary) dark:ring-(--color-primary)/15"
              : "border-gray-200 hover:border-(--color-primary) dark:border-brand-500/25 dark:hover:border-(--color-primary)",
          ].join(" ")}
        >
          <span className={displayValue() ? "text-(--text-heading)" : "text-(--text-muted)"}>
            {displayValue() || placeholder || (mode === "time" ? "Pilih waktu" : mode === "month" ? "Pilih bulan" : mode === "range" ? "Pilih rentang tanggal" : "Pilih tanggal")}
          </span>
          <span className="text-(--text-muted)">{mode === "time" ? <ClockIcon /> : <CalendarIcon />}</span>
        </button>

        {/* TIME */}
        {open && mode === "time" && panel("pemicu",
          <div>
            <input
              type="time"
              value={time}
              onChange={handleTimeChange}
              className="h-11 w-full rounded-lg border border-gray-200 bg-white/70 px-4 text-sm text-(--text-heading) outline-none transition focus:border-(--color-primary) focus:ring-3 focus:ring-(--color-primary)/15 dark:border-brand-500/25 dark:bg-white/4 dark:focus:border-(--color-primary)"
            />
          </div>
        )}

        {/* MONTH-ONLY MODE */}
        {open && mode === "month" && view === "months" && panel(288,
          <div>
            <div className="mb-3 flex items-center justify-between">
              <button type="button" onClick={() => setViewYear((y) => y - 1)} className={navBtn}>‹</button>
              <button
                type="button"
                onClick={() => { setYearPageStart(Math.floor(viewYear / YEARS_PER_PAGE) * YEARS_PER_PAGE); setView("years"); }}
                className="rounded-lg px-3 py-1 text-sm font-semibold text-(--text-heading) transition-colors hover:bg-(--surface-muted)"
              >
                {viewYear}
              </button>
              <button type="button" onClick={() => setViewYear((y) => y + 1)} className={navBtn}>›</button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {MONTHS_SHORT_ID.map((m, idx) => {
                const active = single && single.getFullYear() === viewYear && single.getMonth() === idx;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleMonthPick(idx)}
                    className={[
                      "rounded-lg py-2 text-sm font-medium transition-colors",
                      active ? "bg-(--color-primary) text-(--color-primary-text)" : "text-(--text-body) hover:bg-(--surface-muted)",
                    ].join(" ")}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* CALENDAR MODE (single / range) */}
        {open && isCalendarMode && panel(320,
          <div>
            {/* ── Header: nav + judul yang bisa diklik ── */}
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  if (view === "days") prevMonth();
                  else if (view === "months") setViewYear((y) => y - 1);
                  else setYearPageStart((y) => y - YEARS_PER_PAGE);
                }}
                className={navBtn}
              >
                ‹
              </button>

              {view === "days" && (
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => setView("months")} className="rounded-lg px-2 py-1 text-sm font-semibold text-(--text-heading) transition-colors hover:bg-(--surface-muted)">
                    {MONTHS_ID[viewMonth]}
                  </button>
                  <button type="button" onClick={() => { setYearPageStart(Math.floor(viewYear / YEARS_PER_PAGE) * YEARS_PER_PAGE); setView("years"); }} className="rounded-lg px-2 py-1 text-sm font-semibold text-(--text-heading) transition-colors hover:bg-(--surface-muted)">
                    {viewYear}
                  </button>
                </div>
              )}
              {view === "months" && (
                <button type="button" onClick={() => { setYearPageStart(Math.floor(viewYear / YEARS_PER_PAGE) * YEARS_PER_PAGE); setView("years"); }} className="rounded-lg px-3 py-1 text-sm font-semibold text-(--text-heading) transition-colors hover:bg-(--surface-muted)">
                  {viewYear}
                </button>
              )}
              {view === "years" && (
                <span className="px-3 py-1 text-sm font-semibold text-(--text-heading)">
                  {yearPageStart} – {yearPageStart + YEARS_PER_PAGE - 1}
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  if (view === "days") nextMonth();
                  else if (view === "months") setViewYear((y) => y + 1);
                  else setYearPageStart((y) => y + YEARS_PER_PAGE);
                }}
                className={navBtn}
              >
                ›
              </button>
            </div>

            {/* ── VIEW: DAYS ── */}
            {view === "days" && (
              <>
                <div className="mb-1 grid grid-cols-7 gap-1">
                  {DAYS_ID.map((d) => (
                    <span key={d} className="flex h-8 items-center justify-center text-[10px] font-semibold text-(--text-muted)">{d}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {days.map((d, i) => {
                    const inMonth = isSameMonth(d, new Date(viewYear, viewMonth, 1));
                    const disabledDay = isDisabledDate(d);
                    const isStart = mode === "range" && isSameDay(d, s);
                    const isEnd = mode === "range" && isSameDay(d, e);
                    const inRange = mode === "range" && isBetween(d, s, e);
                    const isSelected = mode === "single" && isSameDay(d, single);
                    const isToday = isSameDay(d, new Date());
                    return (
                      <button
                        key={i}
                        type="button"
                        disabled={disabledDay}
                        onClick={() => handleDayClick(d)}
                        className={[
                          "relative flex h-9 items-center justify-center rounded-lg text-sm transition-colors",
                          !inMonth ? "text-(--text-muted) opacity-40" : "text-(--text-body)",
                          disabledDay ? "cursor-not-allowed opacity-30" : "hover:bg-(--surface-muted)",
                          inRange ? "bg-(--color-primary-light) rounded-none" : "",
                          isStart || isEnd || isSelected
                            ? "bg-(--color-primary) text-(--color-primary-text) font-semibold hover:bg-(--color-primary-hover)"
                            : "",
                          isToday && !isSelected && !isStart && !isEnd ? "ring-1 ring-inset ring-(--color-primary)" : "",
                        ].join(" ")}
                      >
                        {d.getDate()}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* ── VIEW: MONTHS ── */}
            {view === "months" && (
              <div className="grid grid-cols-3 gap-2 py-1">
                {MONTHS_SHORT_ID.map((m, idx) => {
                  const active = idx === viewMonth;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleMonthPick(idx)}
                      className={[
                        "rounded-lg py-3 text-sm font-medium transition-colors",
                        active ? "bg-(--color-primary) text-(--color-primary-text)" : "text-(--text-body) hover:bg-(--surface-muted)",
                      ].join(" ")}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            )}

            {/* ── VIEW: YEARS ── */}
            {view === "years" && (
              <div className="grid grid-cols-3 gap-2 py-1">
                {Array.from({ length: YEARS_PER_PAGE }, (_, i) => yearPageStart + i).map((year) => {
                  const active = year === viewYear;
                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => handleYearPick(year)}
                      className={[
                        "rounded-lg py-3 text-sm font-medium transition-colors",
                        active ? "bg-(--color-primary) text-(--color-primary-text)" : "text-(--text-body) hover:bg-(--surface-muted)",
                      ].join(" ")}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Range footer */}
            {mode === "range" && view === "days" && (
              <div className="mt-3 flex items-center justify-between border-t border-(--border-light) pt-3 text-xs text-(--text-caption)">
                <span>{s ? formatDate(s) : "Mulai"} → {e ? formatDate(e) : "Akhir"}</span>
                <button
                  type="button"
                  onClick={() => { setRange({ start: null, end: null }); onChange?.({ start: null, end: null }); }}
                  className="font-medium text-(--color-primary) hover:underline"
                >
                  Reset
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      {hint && <p className={`mt-1.5 text-xs ${error ? "text-red-500" : "text-(--text-caption)"}`}>{hint}</p>}
    </div>
  );
};

export default DatePicker;
