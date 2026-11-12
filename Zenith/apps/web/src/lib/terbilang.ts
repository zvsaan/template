const SATUAN = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan"]

function tigaAngka(n: number): string {
  const ratus = Math.floor(n / 100)
  const sisa = n % 100
  const puluh = Math.floor(sisa / 10)
  const satu = sisa % 10

  let kata = ""
  if (ratus > 0) kata += ratus === 1 ? "seratus " : `${SATUAN[ratus]} ratus `

  if (sisa >= 11 && sisa <= 19) {
    kata += sisa === 10 ? "sepuluh " : sisa === 11 ? "sebelas " : `${SATUAN[sisa - 10]} belas `
  } else if (puluh > 0) {
    kata += puluh === 1 ? "sepuluh " : `${SATUAN[puluh]} puluh `
    if (satu > 0) kata += `${SATUAN[satu]} `
  } else if (satu > 0) {
    kata += `${SATUAN[satu]} `
  }

  return kata.trim()
}

/** Angka menjadi kata bahasa Indonesia, dipakai pada baris "Terbilang" di
 *  formulir transaksi. Hanya menangani bilangan bulat tak negatif. */
export function terbilang(nominal: number): string {
  const n = Math.round(Math.abs(nominal))
  if (n === 0) return "nol"

  const kelompok: [number, string][] = [
    [1_000_000_000_000, "triliun"],
    [1_000_000_000, "miliar"],
    [1_000_000, "juta"],
    [1_000, "ribu"],
  ]

  let sisa = n
  let kata = ""

  for (const [nilai, label] of kelompok) {
    const banyak = Math.floor(sisa / nilai)
    if (banyak > 0) {
      kata += banyak === 1 && label === "ribu" ? "seribu " : `${tigaAngka(banyak)} ${label} `
      sisa %= nilai
    }
  }

  if (sisa > 0) kata += tigaAngka(sisa)

  return kata.trim().replace(/\s+/g, " ")
}

/** Terbilang lengkap untuk nominal rupiah, kapital tiap kata
 *  (mis. "Satu Juta Dua Ratus Ribu Rupiah"). */
export function terbilangRupiah(nominal: number): string {
  const kata = terbilang(nominal)
    .split(" ")
    .map(satu => (satu ? satu[0].toUpperCase() + satu.slice(1) : satu))
    .join(" ")
  return `${kata} Rupiah`
}
