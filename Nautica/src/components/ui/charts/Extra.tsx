"use client"

import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts"

import { cn } from "@/lib/cn"
import { CHART_COLORS } from "./Charts"

export interface RadarChartCardProps {
  data: Record<string, string | number>[]
  angleKey: string
  series: { key: string; name?: string; color?: string }[]
  height?: number
  className?: string
}

export function RadarChartCard({ data, angleKey, series, height = 280, className }: RadarChartCardProps) {
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer>
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="var(--line)" />
          <PolarAngleAxis dataKey={angleKey} tick={{ fill: "var(--fg-3)", fontSize: 11, fontWeight: 600 }} />
          <PolarRadiusAxis tick={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              borderRadius: 12,
              border: "1px solid var(--line)",
              background: "var(--elevated)",
              fontSize: 12,
            }}
          />
          {series.map((s, i) => {
            const c = s.color ?? CHART_COLORS[i % CHART_COLORS.length]
            return (
              <Radar
                key={s.key}
                name={s.name ?? s.key}
                dataKey={s.key}
                stroke={c}
                fill={c}
                fillOpacity={0.2}
                strokeWidth={2}
              />
            )
          })}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}

export interface HeatmapProps {
  /** Baris × kolom nilai 0..max. */
  rows: { label: string; values: number[] }[]
  columns: string[]
  max?: number
  /** Warna dasar (rgb tanpa alpha), default primary. */
  color?: string
  /** Format tooltip nilai. */
  format?: (v: number) => string
  className?: string
}

/** Heatmap grid sederhana (mis. aktivitas per jam × hari). */
export function Heatmap({
  rows,
  columns,
  max,
  color = "59 108 255",
  format = (v) => String(v),
  className,
}: HeatmapProps) {
  const m = max ?? Math.max(1, ...rows.flatMap((r) => r.values))
  return (
    <div className={cn("overflow-x-auto", className)}>
      <div
        className="grid gap-1 text-[11px] font-semibold text-fg-3"
        style={{ gridTemplateColumns: `auto repeat(${columns.length}, minmax(22px, 1fr))` }}
      >
        <span />
        {columns.map((c) => (
          <span key={c} className="truncate text-center">
            {c}
          </span>
        ))}
        {rows.map((r) => (
          <>
            <span key={r.label} className="pr-2 text-right leading-6">
              {r.label}
            </span>
            {r.values.map((v, i) => (
              <span
                key={`${r.label}-${i}`}
                title={`${r.label} · ${columns[i]}: ${format(v)}`}
                className="h-6 rounded-md ring-1 ring-inset ring-black/5 transition-transform hover:scale-110 dark:ring-white/5"
                style={{ background: `rgb(${color} / ${0.08 + (v / m) * 0.92})` }}
              />
            ))}
          </>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-1.5 text-[11px] text-fg-3">
        Sedikit
        {[0.1, 0.3, 0.55, 0.8, 1].map((a) => (
          <span key={a} className="size-3 rounded-sm" style={{ background: `rgb(${color} / ${a})` }} />
        ))}
        Banyak
      </div>
    </div>
  )
}
