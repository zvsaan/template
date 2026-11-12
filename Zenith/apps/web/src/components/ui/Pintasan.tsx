"use client"
import { useEffect, useRef, useState } from "react"
import { Keyboard } from "lucide-react"

import { useHotkey } from "@/hooks/useHotkey"

export interface Pintasan {
  /** Tombolnya, satu per kotak: ["Alt", "N"]. */
  tombol: string[]
  arti: string
}

/** Daftar pintasan papan ketik, muncul menempel di ikonnya.
 *
 *  Ini bukan pengganti keterangan di tombol — pintasan untuk aksi utama tetap
 *  tertulis di dalam tombolnya sendiri (lihat prop `pintasan` di Button), karena
 *  di situlah orang menemukannya tanpa mencari. Panel ini menampung sisanya:
 *  yang tidak punya tombol untuk ditempeli, seperti "/" ke kotak cari atau
 *  Enter yang memajukan kursor.
 *
 *  Bentuknya panel kecil yang menempel, bukan jendela di tengah layar, supaya
 *  membukanya tidak terasa seperti meninggalkan pekerjaan yang sedang dikerjakan.
 */
export function TombolPintasan({ daftar, judul = "Pintasan papan ketik" }: {
  daftar: Pintasan[]
  judul?: string
}) {
  const [terbuka, setTerbuka] = useState(false)
  const wadah = useRef<HTMLDivElement>(null)
  useHotkey({ key: "?" }, () => setTerbuka(kini => !kini))
  useHotkey({ key: "Escape" }, () => setTerbuka(false), terbuka)

  // Klik di luar menutup panelnya. Dipasang hanya selama terbuka — pendengar
  // yang menganggur di setiap halaman itu biaya yang tidak ada gunanya.
  useEffect(() => {
    if (!terbuka) return
    const klik = (event: MouseEvent) => {
      if (!wadah.current?.contains(event.target as Node)) setTerbuka(false)
    }
    document.addEventListener("mousedown", klik)
    return () => document.removeEventListener("mousedown", klik)
  }, [terbuka])

  // Nama tombolnya berbeda di macOS. Diputuskan SETELAH terpasang, bukan saat
  // render pertama, supaya tulisan dari server dan dari peramban tetap sama —
  // kalau berbeda, React menganggapnya kesalahan dan menggambar ulang halaman.
  const [mac, setMac] = useState(false)
  useEffect(() => { setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) }, [])
  const namaTombol = (tombol: string) => (mac && tombol === "Ctrl" ? "⌘" : mac && tombol === "Alt" ? "⌥" : tombol)

  // Dua pintasan terakhir berlaku di SELURUH aplikasi, jadi ditambahkan sendiri
  // dan tidak perlu ditulis ulang di tiap halaman.
  const semua: Pintasan[] = [
    ...daftar,
    { tombol: ["Ctrl", "K"], arti: "Cari menu dan lompat ke halamannya" },
    { tombol: ["?"], arti: "Membuka daftar ini" },
  ]

  return <div ref={wadah} className="relative flex-shrink-0">
    <button
      type="button"
      onClick={() => setTerbuka(kini => !kini)}
      aria-label={judul}
      aria-expanded={terbuka}
      title={`${judul} (?)`}
      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
        terbuka
          ? "border-blue-300 bg-blue-50 text-blue-600 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-400"
          : "border-slate-200/90 text-slate-500 hover:bg-slate-100 hover:text-blue-600 dark:border-line dark:text-fg-muted dark:hover:bg-surface-hover dark:hover:text-blue-400"
      }`}
    >
      <Keyboard className="h-4 w-4" />
    </button>

    {terbuka && (
      // Ditarik ke kanan karena ikonnya memang berdiri di pojok kanan; kalau
      // dibuka ke kanan, panelnya keluar layar.
      // Ukurannya sengaja mengikuti kerapatan formulir transaksi — `text-[11px]`
      // untuk keterangan dan `text-[10px]` untuk kotak tombolnya, sama seperti
      // LabelRapat di PembelianForm. Sebelumnya `text-sm` dengan `py-2.5`, dan
      // daftar sepanjang sebelas baris jadi setinggi hampir satu layar penuh:
      // panel yang mestinya bisa dilirik sambil mengetik malah menutupi
      // isian yang sedang dikerjakan.
      <div className="glass-dropdown absolute right-0 z-50 mt-2 w-96 rounded-2xl p-3 shadow-xl">
        <p className="px-1 pb-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400 dark:text-fg-muted">
          {judul}
        </p>
        <dl className="divide-y divide-slate-200/60 dark:divide-line">
          {semua.map(satu => <div key={satu.arti} className="flex items-center justify-between gap-3 py-1.5">
            <dt className="min-w-0 flex-1 text-[11px] leading-snug text-slate-600 dark:text-fg-secondary">{satu.arti}</dt>
            <dd className="flex flex-shrink-0 items-center gap-1">
              {satu.tombol.map((tombol, urutan) => <span key={tombol} className="flex items-center gap-1">
                {urutan > 0 && <span className="text-[10px] text-slate-400">+</span>}
                <kbd className="min-w-6 rounded-md border border-slate-300 bg-slate-50 px-1.5 py-0.5 text-center font-mono text-[10px] font-bold text-slate-700 dark:border-line dark:bg-surface-hover dark:text-fg">
                  {namaTombol(tombol)}
                </kbd>
              </span>)}
            </dd>
          </div>)}
        </dl>
      </div>
    )}
  </div>
}
