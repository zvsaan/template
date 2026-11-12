import { DEMO_TODAY } from "@/data/collaboration"

export type Periode = "all" | "today" | "this_month" | "this_year"

export const PERIODE_OPTIONS: { value: Periode; label: string }[] = [
  { value: "all", label: "Semua Periode" },
  { value: "today", label: "Hari Ini" },
  { value: "this_month", label: "Bulan Ini" },
  { value: "this_year", label: "Tahun Ini" },
]

/** Apakah tanggal "YYYY-MM-DD" masuk periode. "Hari ini" mengikuti DEMO_TODAY
 *  agar hasil filter sama di server dan browser; ganti dengan tanggal nyata
 *  saat data sudah dari API. */
export function dalamPeriode(tanggal: string, periode: Periode, hariIni = DEMO_TODAY): boolean {
  if (periode === "today") return tanggal === hariIni
  if (periode === "this_month") return tanggal.slice(0, 7) === hariIni.slice(0, 7)
  if (periode === "this_year") return tanggal.slice(0, 4) === hariIni.slice(0, 4)
  return true
}
