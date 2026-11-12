export const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
const KUNJUNGAN = [1200, 1900, 1500, 2200, 2600, 1800, 1400]
const UNIK = [800, 1200, 1000, 1500, 1900, 1300, 900]

export const traffic = DAYS.map((hari, i) => ({ hari, kunjungan: KUNJUNGAN[i], unik: UNIK[i] }))

export const trafficSources = [
  { name: "Organik", value: 48 },
  { name: "Langsung", value: 22 },
  { name: "Sosial", value: 18 },
  { name: "Referral", value: 12 },
]

export const topPages = [
  { id: 1, halaman: "/beranda", tampilan: "12.4k", bounce: 32, durasi: "2m 14s" },
  { id: 2, halaman: "/produk", tampilan: "8.1k", bounce: 41, durasi: "1m 52s" },
  { id: 3, halaman: "/blog/panduan-ui", tampilan: "5.6k", bounce: 27, durasi: "3m 05s" },
  { id: 4, halaman: "/harga", tampilan: "4.2k", bounce: 55, durasi: "0m 48s" },
]
