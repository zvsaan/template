import { DEMO_TODAY } from "@/data/collaboration"
import { devices, monthlyHistory, topPages, trafficSources } from "@/data/metrics"
import { orders } from "@/data/orders"
import { projects } from "@/data/projects"
import { hitungPesanan } from "./orders"

const BULAN_INI = DEMO_TODAY.slice(0, 7)

/** Ringkasan dashboard. Angka bulan berjalan dihitung dari data pesanan. */
export async function getDashboardSummary() {
  const aktif = orders.filter((o) => o.status !== "Dibatalkan").map(hitungPesanan)
  const bulanIni = aktif.filter((o) => o.tanggal.startsWith(BULAN_INI))
  const pendapatanBulanIni = bulanIni.reduce((t, o) => t + o.total, 0)

  const tren = [
    ...monthlyHistory,
    { bulan: BULAN_INI, pendapatan: pendapatanBulanIni, pesanan: bulanIni.length, pengunjung: 8_240 },
  ]
  const bulanLalu = tren[tren.length - 2]

  const piutang = aktif.filter((o) => o.pembayaran !== "Lunas")
  const proyekBerjalan = projects.filter((p) => p.status === "Berjalan")

  return {
    pendapatanBulanIni,
    pendapatanBulanLalu: bulanLalu.pendapatan,
    pesananBulanIni: bulanIni.length,
    pesananBulanLalu: bulanLalu.pesanan,
    piutang: piutang.reduce((t, o) => t + o.total, 0),
    jumlahPiutang: piutang.length,
    proyekBerjalan: proyekBerjalan.length,
    totalProyek: projects.length,
    rataProgres: Math.round(proyekBerjalan.reduce((t, p) => t + p.progres, 0) / Math.max(1, proyekBerjalan.length)),
    tren,
    statusProyek: (["Perencanaan", "Berjalan", "Tertunda", "Selesai"] as const).map((s) => ({
      nama: s,
      nilai: projects.filter((p) => p.status === s).length,
    })),
  }
}

export async function getAnalytics() {
  const tren = monthlyHistory.map((m) => ({ bulan: m.bulan, pengunjung: m.pengunjung }))
  return { tren, trafficSources, topPages, devices }
}
