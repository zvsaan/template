/** Pemformat tampilan yang dipakai bersama seluruh halaman. */

const angkaId = new Intl.NumberFormat("id-ID")

/** 1500000 → "Rp 1.500.000" */
export const rupiah = (nilai: number) => `Rp ${angkaId.format(Math.round(nilai))}`

/** 1500000 → "Rp 1,5 jt" — untuk sumbu grafik & kartu yang sempit. */
export function rupiahRingkas(nilai: number): string {
  const abs = Math.abs(nilai)
  const satuan: [number, string][] = [[1e12, "T"], [1e9, "M"], [1e6, "jt"], [1e3, "rb"]]
  for (const [batas, label] of satuan) {
    if (abs >= batas) {
      const n = nilai / batas
      return `Rp ${n.toLocaleString("id-ID", { maximumFractionDigits: n < 10 ? 1 : 0 })} ${label}`
    }
  }
  return rupiah(nilai)
}

export const angka = (nilai: number) => angkaId.format(nilai)

/** "YYYY-MM-DD" dibaca sebagai tanggal lokal (bukan UTC) agar tidak bergeser
 *  sehari di zona waktu lain — dan hasil render server sama dengan browser. */
const tanggalLokal = (ymd: string) => {
  const [y, m, d = 1] = ymd.split("-").map(Number)
  return new Date(y, m - 1, d)
}

/** "2026-10-27" → "27 Okt 2026" */
export const tanggal = (ymd: string) =>
  new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(tanggalLokal(ymd))

/** "2026-10" → "Okt 26" */
export const bulanSingkat = (ym: string) =>
  new Intl.DateTimeFormat("id-ID", { month: "short", year: "2-digit" }).format(tanggalLokal(ym))

/** "Dimas Pratama" → "DP" */
export const inisial = (nama: string) =>
  nama
    .split(" ")
    .slice(0, 2)
    .map((k) => k.charAt(0))
    .join("")
    .toUpperCase()
