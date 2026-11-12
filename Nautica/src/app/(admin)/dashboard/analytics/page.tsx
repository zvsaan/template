"use client"

import { Activity, Eye, MousePointerClick, Timer } from "lucide-react"

import { AppShell } from "@/components/layout"
import { AreaChartCard, BarChartCard, DonutChart, RadialBar } from "@/components/ui/charts"
import { Badge, Card, CardHeader, DataTable, Progress, StatCard } from "@/components/ui"
import { DAYS as days, topPages as pages, trafficSources as sources, traffic } from "@/data/analytics"

export default function AnalyticsPage() {
  return (
    <AppShell title="Analytics" crumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Analytics" }]}>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Tampilan halaman" value="124.5k" delta={14.2} icon={<Eye />} />
        <StatCard label="Pengunjung unik" value="48.2k" delta={6.8} icon={<Activity />} tone="success" />
        <StatCard label="Rasio klik" value="3.42%" delta={-1.1} icon={<MousePointerClick />} tone="warning" />
        <StatCard label="Durasi rata-rata" value="2m 31s" delta={4.5} icon={<Timer />} tone="info" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card padding="lg" className="xl:col-span-2">
          <CardHeader title="Trafik Mingguan" subtitle="Kunjungan vs pengunjung unik" />
          <AreaChartCard
            data={traffic}
            xKey="hari"
            series={[
              { key: "kunjungan", name: "Kunjungan" },
              { key: "unik", name: "Unik", color: "#22c8ff" },
            ]}
            height={300}
          />
        </Card>
        <Card padding="lg">
          <CardHeader title="Sumber Trafik" />
          <DonutChart
            data={sources}
            size={180}
            centerLabel={
              <>
                <p className="text-2xl font-bold">100%</p>
              </>
            }
          />
          <div className="mt-4 flex flex-col gap-3">
            {sources.map((s, i) => (
              <Progress
                key={s.name}
                label={s.name}
                value={s.value}
                showValue
                size="sm"
                tone={(["primary", "accent", "success", "warning"] as const)[i]}
              />
            ))}
          </div>
        </Card>
        <Card padding="lg">
          <CardHeader title="Konversi" subtitle="Target vs realisasi" />
          <div className="flex items-center justify-center gap-8">
            <RadialBar
              items={[
                { name: "Target", value: 90 },
                { name: "Realisasi", value: 64 },
              ]}
            />
            <div className="flex flex-col gap-3 text-sm">
              <p>
                <Badge tone="primary" dot>
                  Target
                </Badge>{" "}
                90%
              </p>
              <p>
                <Badge tone="accent" dot>
                  Realisasi
                </Badge>{" "}
                64%
              </p>
            </div>
          </div>
        </Card>
        <Card padding="lg" className="xl:col-span-2">
          <CardHeader title="Perangkat" subtitle="Sesi per perangkat" />
          <BarChartCard
            data={days.map((d, i) => ({
              hari: d,
              desktop: [400, 600, 500, 700, 900, 500, 400][i],
              mobile: [700, 1100, 900, 1300, 1500, 1200, 900][i],
            }))}
            xKey="hari"
            series={[
              { key: "desktop", name: "Desktop" },
              { key: "mobile", name: "Mobile" },
            ]}
            height={240}
          />
        </Card>
        <Card padding="none" className="xl:col-span-3">
          <div className="p-6 pb-4">
            <h3 className="text-lg font-semibold">Halaman Teratas</h3>
          </div>
          <DataTable
            rows={pages}
            rowKey={(r) => r.id}
            className="rounded-none shadow-none"
            columns={[
              {
                key: "halaman",
                header: "Halaman",
                render: (r) => <code className="rounded bg-surface-2 px-2 py-0.5 text-xs">{r.halaman}</code>,
              },
              { key: "tampilan", header: "Tampilan" },
              {
                key: "bounce",
                header: "Bounce",
                render: (r) => (
                  <Badge tone={r.bounce > 50 ? "danger" : r.bounce > 35 ? "warning" : "success"}>{r.bounce}%</Badge>
                ),
              },
              { key: "durasi", header: "Durasi", align: "right" },
            ]}
          />
        </Card>
      </div>
    </AppShell>
  )
}
