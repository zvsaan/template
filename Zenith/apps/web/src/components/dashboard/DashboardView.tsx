"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Bell, FolderKanban, Plus, ShoppingBag, TrendingUp, Wallet } from "lucide-react"
import type { AppNotification } from "@zenith/shared"

import { Section } from "@/components/common/Panel"
import { StatCard, StatGrid } from "@/components/common/StatCard"
import { Badge, Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from "@/components/ui"
import { AreaChartCard, PieChartCard, ProgressChartCard } from "@/components/ui/charts"
import { usePintasanTambah } from "@/components/ui/Daftar"
import { APP_CONFIG, DEMO_USER } from "@/lib/app-config"
import { bulanSingkat, rupiah, rupiahRingkas, tanggal } from "@/lib/format"
import { VARIAN_PESANAN } from "@/lib/status"
import type { getDashboardSummary } from "@/services/dashboard"
import type { OrderRow } from "@/services/orders"
import type { ProjectRow } from "@/services/projects"

type Summary = Awaited<ReturnType<typeof getDashboardSummary>>

const WARNA_NOTIF: Record<AppNotification["jenis"], string> = {
  info: "bg-sky-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
}

function selisih(kini: number, lalu: number) {
  if (!lalu) return "—"
  const persen = Math.round(((kini - lalu) / lalu) * 100)
  return `${persen >= 0 ? "+" : ""}${persen}% dari bulan lalu`
}

export function DashboardView({
  summary,
  recentOrders,
  activeProjects,
  notifications,
}: {
  summary: Summary
  recentOrders: OrderRow[]
  activeProjects: ProjectRow[]
  notifications: AppNotification[]
}) {
  const router = useRouter()
  usePintasanTambah(() => router.push("/pesanan/tambah"))

  return (
    <div className="space-y-6">
      {/* Sapaan + aksi cepat */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a2540] via-[#13308a] to-indigo-700 p-6 text-white shadow-[0_22px_55px_-34px_rgba(8,47,73,0.6)] sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/30 blur-3xl" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100/80">{APP_CONFIG.name} Dashboard</p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Selamat datang, {DEMO_USER.name.split(" ")[0]} 👋</h1>
            <p className="mt-1.5 max-w-xl text-sm text-white/75">
              {summary.pesananBulanIni} pesanan bulan ini dan {summary.proyekBerjalan} proyek sedang berjalan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/proyek">
              <span className="inline-flex h-9 items-center rounded-xl border border-white/30 bg-white/10 px-4 text-xs font-bold text-white transition-colors hover:bg-white/20">
                Lihat Proyek
              </span>
            </Link>
            <Link href="/pesanan/tambah">
              <span className="inline-flex h-9 items-center gap-2 rounded-xl bg-white px-4 text-xs font-bold text-blue-700 shadow-sm transition-colors hover:bg-blue-50">
                <Plus className="h-3.5 w-3.5" /> Pesanan Baru
                <kbd className="rounded-md border border-blue-200 px-1.5 py-0.5 font-mono text-[10px]">Ctrl+N</kbd>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <StatGrid>
        <StatCard icon={Wallet} tone="emerald" label="Pendapatan Bulan Ini" value={rupiahRingkas(summary.pendapatanBulanIni)} caption={selisih(summary.pendapatanBulanIni, summary.pendapatanBulanLalu)} />
        <StatCard icon={ShoppingBag} label="Pesanan Bulan Ini" value={summary.pesananBulanIni} caption={selisih(summary.pesananBulanIni, summary.pesananBulanLalu)} />
        <StatCard icon={TrendingUp} tone="rose" label="Piutang" value={rupiahRingkas(summary.piutang)} caption={`${summary.jumlahPiutang} pesanan belum lunas`} />
        <StatCard icon={FolderKanban} tone="violet" label="Proyek Berjalan" value={`${summary.proyekBerjalan}/${summary.totalProyek}`} caption={`rata-rata progres ${summary.rataProgres}%`} />
      </StatGrid>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <AreaChartCard
          className="xl:col-span-2"
          title="Tren Pendapatan"
          description="12 bulan terakhir"
          height={300}
          format="rupiah"
          data={summary.tren.map((t) => ({ bulan: bulanSingkat(t.bulan), pendapatan: t.pendapatan }))}
          xKey="bulan"
          series={[{ key: "pendapatan", label: "Pendapatan" }]}
        />
        <PieChartCard
          title="Status Proyek"
          description={`${summary.totalProyek} proyek`}
          height={300}
          donut
          data={summary.statusProyek.map((s) => ({ label: s.nama, value: s.nilai }))}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Section
          className="xl:col-span-2"
          title="Pesanan Terbaru"
          description="6 pesanan terakhir"
          action={
            <Link href="/pesanan" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400">
              Semua pesanan <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <TableContainer className="rounded-none border-0 shadow-none">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nomor</TableHead>
                  <TableHead>Klien</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-semibold text-slate-900 dark:text-fg">{o.nomor}</TableCell>
                    <TableCell>{o.klien.perusahaan}</TableCell>
                    <TableCell>{tanggal(o.tanggal)}</TableCell>
                    <TableCell className="text-right tabular-nums">{rupiah(o.total)}</TableCell>
                    <TableCell>
                      <Badge variant={VARIAN_PESANAN[o.status]} size="sm">{o.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Section>

        <Section title="Notifikasi" action={<Bell className="h-4 w-4 text-slate-400" />}>
          <ul className="space-y-4">
            {notifications.map((n) => (
              <li key={n.id} className="flex gap-3">
                <span className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${WARNA_NOTIF[n.jenis]} ${n.dibaca ? "opacity-40" : ""}`} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 dark:text-fg">{n.judul}</p>
                  <p className="text-xs text-slate-500 dark:text-fg-muted">{n.isi}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400 dark:text-fg-disabled">{n.waktu}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <ProgressChartCard
        title="Progres Proyek Berjalan"
        description="Persentase penyelesaian tiap proyek"
        data={activeProjects.map((p) => ({ label: `${p.nama} · ${p.klien.perusahaan}`, value: p.progres, valueLabel: `${p.progres}%` }))}
      />
    </div>
  )
}
