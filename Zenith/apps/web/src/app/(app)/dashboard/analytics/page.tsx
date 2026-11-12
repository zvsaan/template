import { Eye, LineChart, MousePointerClick, Timer, Users } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { Section } from "@/components/common/Panel"
import { StatCard, StatGrid } from "@/components/common/StatCard"
import { Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from "@/components/ui"
import { BarChartCard, LineChartCard, PieChartCard } from "@/components/ui/charts"
import { angka, bulanSingkat } from "@/lib/format"
import { getAnalytics } from "@/services/dashboard"

export const metadata = { title: "Analytics" }

const durasi = (detik: number) => `${Math.floor(detik / 60)}m ${String(detik % 60).padStart(2, "0")}d`

export default async function AnalyticsPage() {
  const { tren, trafficSources, topPages, devices } = await getAnalytics()
  const terakhir = tren[tren.length - 1]
  const totalTampilan = topPages.reduce((t, p) => t + p.tampilan, 0)
  const rataDurasi = Math.round(topPages.reduce((t, p) => t + p.rataDetik, 0) / topPages.length)
  const rataBounce = Math.round(topPages.reduce((t, p) => t + p.bounce, 0) / topPages.length)

  return (
    <div className="space-y-6">
      <ListHeader
        icon={LineChart}
        title="Analytics"
        description="Kunjungan, sumber trafik, dan halaman terpopuler."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Analytics" }]}
      />

      <StatGrid>
        <StatCard icon={Users} label="Pengunjung Bulan Ini" value={angka(terakhir.pengunjung)} caption="pengunjung unik" />
        <StatCard icon={Eye} tone="violet" label="Tampilan Halaman" value={angka(totalTampilan)} caption="5 halaman teratas" />
        <StatCard icon={Timer} tone="emerald" label="Rata-rata Durasi" value={durasi(rataDurasi)} caption="per kunjungan" />
        <StatCard icon={MousePointerClick} tone="amber" label="Bounce Rate" value={`${rataBounce}%`} caption="semakin kecil semakin baik" />
      </StatGrid>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <LineChartCard
          className="xl:col-span-2"
          title="Pengunjung per Bulan"
          height={300}
          data={tren.map((t) => ({ bulan: bulanSingkat(t.bulan), pengunjung: t.pengunjung }))}
          xKey="bulan"
          series={[{ key: "pengunjung", label: "Pengunjung" }]}
        />
        <PieChartCard title="Perangkat" height={300} donut data={devices.map((d) => ({ label: d.nama, value: d.nilai }))} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <BarChartCard
          title="Sumber Trafik"
          description="Persentase kunjungan"
          height={280}
          data={trafficSources.map((s) => ({ sumber: s.nama, persen: s.nilai }))}
          xKey="sumber"
          series={[{ key: "persen", label: "Persen" }]}
        />
        <Section className="xl:col-span-2" title="Halaman Terpopuler" description="Berdasarkan jumlah tampilan">
          <TableContainer className="rounded-none border-0 shadow-none">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Halaman</TableHead>
                  <TableHead className="text-right">Tampilan</TableHead>
                  <TableHead className="text-right">Rata-rata Durasi</TableHead>
                  <TableHead className="text-right">Bounce</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topPages.map((p) => (
                  <TableRow key={p.halaman}>
                    <TableCell className="font-mono text-xs font-semibold text-slate-800 dark:text-fg">{p.halaman}</TableCell>
                    <TableCell className="text-right tabular-nums">{angka(p.tampilan)}</TableCell>
                    <TableCell className="text-right tabular-nums">{durasi(p.rataDetik)}</TableCell>
                    <TableCell className="text-right tabular-nums">{p.bounce}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Section>
      </div>
    </div>
  )
}
