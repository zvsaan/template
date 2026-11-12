/**
 * Riwayat bulanan sebelum data pesanan contoh dimulai. Bulan berjalan
 * (Oktober 2026) TIDAK ditulis di sini — dihitung dari data pesanan oleh
 * services/dashboard, supaya grafik selalu cocok dengan tabel pesanan.
 */
export const monthlyHistory = [
  { bulan: "2025-11", pendapatan: 182_000_000, pesanan: 9, pengunjung: 4_820 },
  { bulan: "2025-12", pendapatan: 236_000_000, pesanan: 12, pengunjung: 5_310 },
  { bulan: "2026-01", pendapatan: 158_000_000, pesanan: 8, pengunjung: 4_150 },
  { bulan: "2026-02", pendapatan: 201_000_000, pesanan: 10, pengunjung: 4_980 },
  { bulan: "2026-03", pendapatan: 264_000_000, pesanan: 13, pengunjung: 6_020 },
  { bulan: "2026-04", pendapatan: 219_000_000, pesanan: 11, pengunjung: 5_640 },
  { bulan: "2026-05", pendapatan: 298_000_000, pesanan: 14, pengunjung: 6_870 },
  { bulan: "2026-06", pendapatan: 276_000_000, pesanan: 12, pengunjung: 6_410 },
  { bulan: "2026-07", pendapatan: 312_000_000, pesanan: 15, pengunjung: 7_230 },
  { bulan: "2026-08", pendapatan: 289_000_000, pesanan: 13, pengunjung: 7_050 },
  { bulan: "2026-09", pendapatan: 341_000_000, pesanan: 16, pengunjung: 7_880 },
]

/** Sumber kunjungan untuk halaman Analytics (persentase). */
export const trafficSources = [
  { nama: "Organik", nilai: 46 },
  { nama: "Langsung", nilai: 24 },
  { nama: "Referral", nilai: 17 },
  { nama: "Sosial", nilai: 13 },
]

/** Halaman paling sering dibuka (Analytics). */
export const topPages = [
  { halaman: "/dashboard", tampilan: 12_480, rataDetik: 134, bounce: 28 },
  { halaman: "/pesanan", tampilan: 8_920, rataDetik: 212, bounce: 19 },
  { halaman: "/proyek", tampilan: 6_340, rataDetik: 178, bounce: 24 },
  { halaman: "/klien", tampilan: 4_110, rataDetik: 96, bounce: 35 },
  { halaman: "/kalender", tampilan: 2_870, rataDetik: 88, bounce: 41 },
]

/** Perangkat pengunjung (Analytics). */
export const devices = [
  { nama: "Desktop", nilai: 58 },
  { nama: "Ponsel", nilai: 34 },
  { nama: "Tablet", nilai: 8 },
]
