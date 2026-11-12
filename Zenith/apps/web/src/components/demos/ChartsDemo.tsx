import { AreaChartCard, BarChartCard, LineChartCard, MixedChartCard, PieChartCard, ProgressChartCard } from "@/components/ui/charts"
import { bulanSingkat } from "@/lib/format"
import { getDashboardSummary } from "@/services/dashboard"

export async function ChartsDemo() {
  const { tren, statusProyek } = await getDashboardSummary()
  const data = tren.map((t) => ({ bulan: bulanSingkat(t.bulan), pendapatan: t.pendapatan, pesanan: t.pesanan, pengunjung: t.pengunjung }))

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <AreaChartCard title="Area" description="Pendapatan bulanan" format="rupiah" data={data} xKey="bulan" series={[{ key: "pendapatan", label: "Pendapatan" }]} />
      <LineChartCard title="Garis" description="Pengunjung bulanan" data={data} xKey="bulan" series={[{ key: "pengunjung", label: "Pengunjung" }]} />
      <BarChartCard title="Batang" description="Jumlah pesanan" data={data} xKey="bulan" series={[{ key: "pesanan", label: "Pesanan" }]} />
      <MixedChartCard title="Kombinasi" description="Pesanan (batang) & pengunjung (garis)" data={data} xKey="bulan" barSeries={[{ key: "pesanan", label: "Pesanan" }]} lineSeries={[{ key: "pengunjung", label: "Pengunjung" }]} />
      <PieChartCard title="Donut" description="Status proyek" donut data={statusProyek.map((s) => ({ label: s.nama, value: s.nilai }))} />
      <ProgressChartCard title="Progres" description="Target kuartal" data={[{ label: "Pendapatan", value: 78 }, { label: "Klien baru", value: 62 }, { label: "Proyek selesai", value: 45 }, { label: "Kepuasan klien", value: 91 }]} />
    </div>
  )
}
