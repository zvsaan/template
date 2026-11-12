"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { cn } from "@/lib/cn"

/** Palet chart — selaras dengan token brand. */
export const CHART_COLORS = ["#3b6cff", "#22c8ff", "#10b981", "#f59e0b", "#6a5cff", "#f43f5e"]

const axis = { tick: { fill: "var(--fg-3)", fontSize: 11, fontWeight: 600 }, axisLine: false, tickLine: false } as const
const grid = { stroke: "var(--line)", strokeDasharray: "4 4", vertical: false } as const

function TooltipBox({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-line bg-elevated px-3 py-2 text-xs shadow-pop">
      <p className="mb-1 font-bold">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-2 text-fg-2">
          <span className="size-2 rounded-full" style={{ background: p.color }} />
          {p.name}: <b className="text-fg">{p.value}</b>
        </p>
      ))}
    </div>
  )
}

export interface SeriesChartProps {
  data: Record<string, string | number>[]
  xKey: string
  series: { key: string; name?: string; color?: string }[]
  height?: number
  className?: string
}

export function AreaChartCard({ data, xKey, series, height = 260, className }: SeriesChartProps) {
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
          <defs>
            {series.map((s, i) => {
              const c = s.color ?? CHART_COLORS[i % CHART_COLORS.length]
              return (
                <linearGradient key={s.key} id={`g-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={c} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={c} stopOpacity={0} />
                </linearGradient>
              )
            })}
          </defs>
          <CartesianGrid {...grid} />
          <XAxis dataKey={xKey} {...axis} />
          <YAxis {...axis} />
          <Tooltip content={<TooltipBox />} />
          {series.map((s, i) => {
            const c = s.color ?? CHART_COLORS[i % CHART_COLORS.length]
            return (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.name ?? s.key}
                stroke={c}
                strokeWidth={3}
                fill={`url(#g-${s.key})`}
                dot={false}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            )
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function LineChartCard({ data, xKey, series, height = 260, className }: SeriesChartProps) {
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
          <CartesianGrid {...grid} />
          <XAxis dataKey={xKey} {...axis} />
          <YAxis {...axis} />
          <Tooltip content={<TooltipBox />} />
          {series.map((s, i) => (
            <Line
              key={s.key}
              type="monotone"
              dataKey={s.key}
              name={s.name ?? s.key}
              stroke={s.color ?? CHART_COLORS[i % CHART_COLORS.length]}
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function BarChartCard({ data, xKey, series, height = 260, className }: SeriesChartProps) {
  return (
    <div className={cn("w-full", className)} style={{ height }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ left: -20, right: 8, top: 8 }} barGap={4}>
          <CartesianGrid {...grid} />
          <XAxis dataKey={xKey} {...axis} />
          <YAxis {...axis} />
          <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--surface-2)" }} />
          {series.map((s, i) => (
            <Bar
              key={s.key}
              dataKey={s.key}
              name={s.name ?? s.key}
              fill={s.color ?? CHART_COLORS[i % CHART_COLORS.length]}
              radius={[8, 8, 8, 8]}
              maxBarSize={22}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export interface DonutChartProps {
  data: { name: string; value: number; color?: string }[]
  size?: number
  centerLabel?: React.ReactNode
  className?: string
}

export function DonutChart({ data, size = 200, centerLabel, className }: DonutChartProps) {
  return (
    <div className={cn("relative mx-auto", className)} style={{ width: size, height: size }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius="68%"
            outerRadius="100%"
            paddingAngle={3}
            cornerRadius={8}
            stroke="none"
          >
            {data.map((d, i) => (
              <Cell key={d.name} fill={d.color ?? CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<TooltipBox />} />
        </PieChart>
      </ResponsiveContainer>
      {centerLabel && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          {centerLabel}
        </div>
      )}
    </div>
  )
}

export function ChartLegend({ items, className }: { items: { name: string; color?: string }[]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      {items.map((it, i) => (
        <span key={it.name} className="flex items-center gap-2 text-xs font-semibold text-fg-2">
          <span
            className="size-2.5 rounded-full"
            style={{ background: it.color ?? CHART_COLORS[i % CHART_COLORS.length] }}
          />
          {it.name}
        </span>
      ))}
    </div>
  )
}
