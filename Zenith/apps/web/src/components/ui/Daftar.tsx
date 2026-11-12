"use client"

import React, { forwardRef, useImperativeHandle, useRef } from "react"
import { ChevronRight, MoreVertical, Search } from "lucide-react"

import { useHotkey } from "@/hooks/useHotkey"
import { Dropdown, type DropdownItem } from "./Dropdown"
import { Tooltip } from "./Tooltip"
import type { Pintasan } from "./Pintasan"

/** Potongan-potongan halaman DAFTAR yang harus sama di seluruh aplikasi.
 *
 *  Tujuannya: pemakai cukup belajar sekali — "cari di sini, pintasan di sini,
 *  filter di sini" — karena setiap daftar memakai potongan yang sama.
 *
 *  Aturannya:
 *  - DAFTAR DOKUMEN (satu baris = satu nota yang punya rincian): panah bulat di
 *    kolom pertama, dan kolom Aksi di ujung kanan berisi menu titik tiga —
 *    didahului tombol Cetak bila dokumennya bisa dicetak.
 *  - DAFTAR BACAAN (satu baris = satu barang/akun/pihak): tanpa panah.
 *  - Semua daftar: kotak cari di kiri baris kontrol (tekan "/"), penyaring dan
 *    Kolom di kanan, lalu ikon papan ketik; Tambah di kanan atas (Ctrl+N). */

/* ─── Kotak cari ────────────────────────────────────────────────────────── */

export interface KotakCariProps {
  nilai: string
  onUbah: (teks: string) => void
  petunjuk: string
  /** Matikan pintasan "/" selagi ada formulir atau dialog di atas daftar. */
  pintasanAktif?: boolean
}

/** Kotak cari baku. Lebarnya tetap — dulu ada yang terlalu sempit sampai
 *  petunjuknya terpotong ("Cari kode, nama, atau nar…").
 *
 *  "/" memindahkan kursor ke sini dari mana pun di halaman; Esc mengosongkannya
 *  lalu melepas kursor, supaya pintasan halaman kembali bekerja. */
export const KotakCari = forwardRef<HTMLInputElement, KotakCariProps>(function KotakCari(
  { nilai, onUbah, petunjuk, pintasanAktif = true },
  ref,
) {
  const isian = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => isian.current as HTMLInputElement)
  useHotkey({ key: "/" }, () => isian.current?.focus(), pintasanAktif)

  return (
    <div className="relative flex items-center w-full sm:w-72 sm:shrink-0">
      <Search className="w-3.5 h-3.5 text-slate-400 dark:text-fg-muted absolute left-3 pointer-events-none" />
      <input
        ref={isian}
        type="text"
        value={nilai}
        placeholder={petunjuk}
        aria-label={petunjuk}
        onChange={e => onUbah(e.target.value)}
        onKeyDown={e => {
          if (e.key !== "Escape") return
          if (nilai) onUbah("")
          isian.current?.blur()
        }}
        className="w-full h-9 pl-8.5 pr-9 rounded-xl bg-white/90 dark:bg-surface border border-slate-200/90 dark:border-line text-xs font-semibold text-slate-800 dark:text-fg placeholder:font-normal placeholder:text-slate-400 dark:placeholder:text-fg-muted focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/10 transition-colors shadow-2xs"
      />
      {/* Penanda "/" di ujung kotak: pintasannya diumumkan di tempat ia dipakai. */}
      <kbd className="absolute right-2.5 pointer-events-none rounded border border-slate-200 dark:border-line px-1.5 text-[10px] font-mono font-bold text-slate-400 dark:text-fg-muted">
        /
      </kbd>
    </div>
  )
})

/* ─── Tombol Tambah ─────────────────────────────────────────────────────── */

/** Pintasan Tambah untuk seluruh daftar.
 *
 *  Yang tertulis di tombol Ctrl+N — aplikasi ini dipasang sebagai PWA, dan di
 *  jendela terpasang tombol itu sampai ke halaman. Alt+N dan Insert ikut
 *  dipasang tanpa diumumkan: di tab peramban biasa Chrome menyimpan Ctrl+N
 *  untuk dirinya sendiri, dan dua cadangan itu menjaga pintasannya tetap hidup. */
export function usePintasanTambah(aksi: () => void, aktif = true) {
  useHotkey({ key: "n", ctrl: true, allowInEditable: true }, aksi, aktif)
  useHotkey({ key: "n", alt: true }, aksi, aktif)
  useHotkey({ key: "Insert" }, aksi, aktif)
}

/** Isi baku panel pintasan di sebuah daftar. Halaman boleh menambah miliknya
 *  sendiri di belakangnya. */
export function pintasanDaftar(opsi: { tambah?: string }): Pintasan[] {
  return [
    ...(opsi.tambah ? [
      { tombol: ["Ctrl", "N"], arti: opsi.tambah },
      { tombol: ["Alt", "N"], arti: "Sama dengan Ctrl+N, bila dibuka di tab peramban biasa" },
    ] : []),
    { tombol: ["/"], arti: "Pindah ke kotak cari" },
    { tombol: ["Esc"], arti: "Kosongkan kotak cari / tutup jendela" },
  ]
}

/* ─── Tabel ─────────────────────────────────────────────────────────────── */

/** Kelas baku tabel daftar — bentuknya mengikuti daftar Pembelian. */
export const GAYA_TABEL = {
  wadah: "overflow-x-auto rounded-xl border border-slate-200/70 dark:border-line",
  tabel: "w-full text-xs text-left",
  barisKepala: "bg-[var(--accent-50)] dark:bg-surface-hover/80 text-[11px] font-bold text-slate-700 dark:text-fg-secondary border-b border-slate-200/80 dark:border-line",
  kepala: "py-3 px-3 font-bold",
  badan: "divide-y divide-slate-100 dark:divide-line bg-white dark:bg-surface",
  baris: "hover:bg-accent-50/20 dark:hover:bg-surface-hover/40 transition-colors",
  sel: "py-2.5 px-3",
  kosong: "text-center py-10 text-slate-500 dark:text-fg-muted",
} as const

/** Panah pembuka rincian di kolom pertama daftar dokumen. */
export function TombolRincian({ terbuka, onClick }: { terbuka: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={terbuka}
      title={terbuka ? "Tutup Rincian" : "Buka Rincian"}
      className="w-7 h-7 rounded-full bg-accent-50 dark:bg-accent-900/20 text-accent-600 dark:text-accent-400 border border-accent-200/80 dark:border-accent-800/40 flex items-center justify-center hover:bg-accent-100 dark:hover:bg-accent-900/40 transition-colors cursor-pointer mx-auto"
    >
      <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${terbuka ? "rotate-90" : ""}`} />
    </button>
  )
}

/** Baris yang terbuka di bawah panah: rinciannya dibingkai dan menjorok, supaya
 *  jelas milik baris di atasnya. */
export function BarisRincian({ kolom, children }: { kolom: number; children: React.ReactNode }) {
  return (
    <tr className="bg-slate-50/60 dark:bg-surface-hover/30">
      <td colSpan={kolom} className="p-3 sm:p-4">
        <div className="overflow-x-auto rounded-xl border border-slate-200/70 dark:border-line bg-white dark:bg-surface ml-4 sm:ml-8">
          {children}
        </div>
      </td>
    </tr>
  )
}

/** Kelas tabel DI DALAM BarisRincian. */
export const GAYA_RINCIAN = {
  tabel: "w-full text-xs",
  barisKepala: "bg-[var(--accent-50)] dark:bg-surface-hover text-[11px] font-bold text-slate-500 dark:text-fg-muted uppercase",
  kepala: "px-3.5 py-2",
  sel: "px-3.5 py-2",
  badan: "divide-y divide-slate-100 dark:divide-line",
  pesan: "px-3.5 py-3 text-slate-500 dark:text-fg-muted",
} as const

const GAYA_TOMBOL_AKSI =
  "w-8 h-8 rounded-lg border border-slate-200/90 dark:border-line bg-white/80 dark:bg-surface hover:bg-slate-50 dark:hover:bg-surface-hover flex items-center justify-center text-slate-600 dark:text-fg-muted hover:text-[var(--accent-700)] dark:hover:text-[var(--accent-primary)] shadow-2xs cursor-pointer transition-colors"

/** Kolom Aksi daftar dokumen.
 *
 *  Selalu berakhir dengan menu titik tiga, apa pun banyaknya aksi — bentuk yang
 *  sama di setiap daftar lebih penting daripada menghemat satu klik. `cepat`
 *  hanya untuk satu aksi yang memang paling sering, yaitu Cetak. */
export function AksiBaris({ cepat, menu }: { cepat?: DropdownItem; menu: DropdownItem[] }) {
  const Ikon = cepat?.icon
  return (
    <div className="flex items-center justify-center gap-1.5">
      {cepat && Ikon && (
        <Tooltip content={cepat.label}>
          <button type="button" onClick={cepat.onClick} aria-label={cepat.label} className={GAYA_TOMBOL_AKSI}>
            <Ikon className="w-4 h-4" />
          </button>
        </Tooltip>
      )}
      {menu.length > 0 && (
        <Dropdown
          items={menu}
          trigger={
            <span className={GAYA_TOMBOL_AKSI} title="Aksi Lainnya" aria-label="Aksi lainnya">
              <MoreVertical className="w-4 h-4" />
            </span>
          }
        />
      )}
    </div>
  )
}

/* ─── Sel ───────────────────────────────────────────────────────────────── */

/** Nama pihak (supplier, pelanggan) dengan kodenya kecil di bawah.
 *
 *  Nama yang dibaca orang; kode tetap terlihat untuk yang mencarinya, tetapi
 *  tidak lagi berdiri di depan seperti "SUP-001 — ATANG". */
export function SelPihak({ nama, kode }: { nama: string; kode?: string | null }) {
  return (
    <div className="min-w-0">
      <p className="font-semibold text-slate-800 dark:text-fg truncate">{nama}</p>
      {kode && <p className="font-mono text-[10px] text-slate-400 dark:text-fg-muted">{kode}</p>}
    </div>
  )
}

/** Memisah "KODE — Nama" yang dikirim sebagian API daftar. */
export function pisahKodeNama(teks: string): { kode: string | null; nama: string } {
  const i = teks.indexOf(" — ")
  return i < 0 ? { kode: null, nama: teks } : { kode: teks.slice(0, i), nama: teks.slice(i + 3) }
}
