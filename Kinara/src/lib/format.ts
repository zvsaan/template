/** Pemformat tampilan yang dipakai bersama. */

export const formatRupiah = (value: number): string =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

export const formatAngka = (value: number): string => value.toLocaleString("id-ID");

/**
 * Rupiah ringkas untuk sumbu grafik: "Rp 1,5 M". Nilai persisnya tetap muncul
 * di tooltip.
 */
export const formatRupiahRingkas = (value: number): string => {
  const abs = Math.abs(value);
  const satuan: [number, string][] = [
    [1_000_000_000_000, "T"],
    [1_000_000_000, "M"],
    [1_000_000, "jt"],
    [1_000, "rb"],
  ];
  for (const [batas, label] of satuan) {
    if (abs >= batas) {
      const angka = value / batas;
      return `Rp ${angka.toLocaleString("id-ID", { maximumFractionDigits: angka < 10 ? 1 : 0 })} ${label}`;
    }
  }
  return `Rp ${value.toLocaleString("id-ID")}`;
};

/**
 * "2026-10-27" dibaca sebagai tanggal kalender lokal. `new Date("2026-10-27")`
 * berarti tengah malam UTC, yang di zona waktu lain bisa bergeser sehari —
 * dan membuat hasil render server berbeda dengan browser.
 */
const tanggalLokal = (ymd: string) => {
  const [y, m, d = 1] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const formatTanggal = (iso: string | Date | null | undefined): string => {
  if (!iso) return "-";
  return new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "long", year: "numeric" }).format(
    typeof iso === "string" ? tanggalLokal(iso) : iso,
  );
};

/** "2026-09" → "Sep 2026" */
export const namaBulan = (ym: string) =>
  new Intl.DateTimeFormat("id-ID", { month: "short", year: "numeric" }).format(tanggalLokal(ym));
