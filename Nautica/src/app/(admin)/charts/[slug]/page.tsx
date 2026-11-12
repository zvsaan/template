"use client"

import { notFound, useParams } from "next/navigation"

import { AppShell } from "@/components/layout"
import {
  AreaChartCard,
  BarChartCard,
  ChartLegend,
  DonutChart,
  Gauge,
  Heatmap,
  LineChartCard,
  RadarChartCard,
  RadialBar,
} from "@/components/ui/charts"
import { Badge, ComponentCard } from "@/components/ui"
import { activityHeatmap, deviceShare, radialTargets, skillComparison } from "@/data/charts"
import { monthlyStats as data, statSeries as series } from "@/data/sales"

const PAGES: Record<string, { title: string; render: () => React.ReactNode }> = {
  line: {
    title: "Line Chart",
    render: () => (
      <>
        <ComponentCard title="Line — 3 seri">
          <LineChartCard data={data} xKey="bulan" series={series} height={320} />
          <ChartLegend items={series} className="mt-4" />
        </ComponentCard>
        <ComponentCard title="Area — gradien">
          <AreaChartCard data={data} xKey="bulan" series={series.slice(0, 2)} height={320} />
          <ChartLegend items={series.slice(0, 2)} className="mt-4" />
        </ComponentCard>
      </>
    ),
  },
  bar: {
    title: "Bar Chart",
    render: () => (
      <>
        <ComponentCard title="Bar — 1 seri">
          <BarChartCard data={data} xKey="bulan" series={[series[0]]} height={320} />
        </ComponentCard>
        <ComponentCard title="Bar — berdampingan">
          <BarChartCard data={data} xKey="bulan" series={series} height={320} />
          <ChartLegend items={series} className="mt-4" />
        </ComponentCard>
      </>
    ),
  },
  donut: {
    title: "Donut & Gauge",
    render: () => (
      <>
        <ComponentCard title="Donut">
          <DonutChart
            data={deviceShare}
            size={220}
            centerLabel={
              <>
                <p className="text-2xl font-bold">2.4k</p>
                <p className="text-xs text-fg-3">Pengunjung</p>
              </>
            }
          />
          <ChartLegend items={deviceShare} className="mt-4 justify-center" />
        </ComponentCard>
        <ComponentCard title="Gauge">
          <Gauge value={68} size={280}>
            <span className="text-3xl font-bold">68%</span>
            <Badge tone="success" className="mt-1">
              +4.2%
            </Badge>
          </Gauge>
        </ComponentCard>
        <ComponentCard title="Radial bar">
          <div className="flex items-center justify-center gap-8">
            <RadialBar items={radialTargets} />
            <ChartLegend
              items={[{ name: "Target 80%" }, { name: "Tercapai 60%" }, { name: "Sisa 40%" }]}
              className="flex-col items-start"
            />
          </div>
        </ComponentCard>
      </>
    ),
  },
  radar: {
    title: "Radar & Heatmap",
    render: () => (
      <>
        <ComponentCard title="Radar - perbandingan skill 2 kandidat">
          <RadarChartCard
            data={skillComparison}
            angleKey="k"
            series={[
              { key: "a", name: "Ayu" },
              { key: "b", name: "Bima" },
            ]}
          />
          <ChartLegend items={[{ name: "Ayu" }, { name: "Bima" }]} className="mt-2 justify-center" />
        </ComponentCard>
        <ComponentCard title="Heatmap - aktivitas per jam x hari">
          <Heatmap columns={activityHeatmap.columns} rows={activityHeatmap.rows} format={(v) => `${v} sesi`} />
        </ComponentCard>
      </>
    ),
  },
}

export default function ChartPage() {
  const { slug } = useParams<{ slug: string }>()
  const page = PAGES[slug]
  if (!page) notFound()
  return (
    <AppShell title={page.title} crumbs={[{ label: "Chart" }, { label: page.title }]}>
      <div className="grid gap-6 xl:grid-cols-2">{page.render()}</div>
    </AppShell>
  )
}
