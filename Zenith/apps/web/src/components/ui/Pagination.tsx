"use client";

import React from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  pageSize: number;
  /** Pilihan jumlah baris per halaman. Diberikan bersama onPageSizeChange. */
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
}

const PILIHAN_BAWAAN = [10, 25, 50, 100];

/** Nomor halaman yang ditampilkan, dengan titik-titik bila terlalu banyak.
 *
 *  Halaman pertama dan terakhir selalu terlihat, beserta satu tetangga di kiri
 *  dan kanan halaman yang sedang dibuka. Tanpa ini, daftar dengan seratus
 *  halaman akan memanjang keluar layar. */
export function nomorTampil(page: number, totalPages: number): (number | "sela")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

  const hasil: (number | "sela")[] = [1];
  const mulai = Math.max(2, page - 1);
  const akhir = Math.min(totalPages - 1, page + 1);

  if (mulai > 2) hasil.push("sela");
  for (let i = mulai; i <= akhir; i++) hasil.push(i);
  if (akhir < totalPages - 1) hasil.push("sela");
  hasil.push(totalPages);
  return hasil;
}

const tombol =
  "h-8 min-w-8 px-2 rounded-lg border border-slate-200/90 bg-white/80 text-slate-600 " +
  "hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer " +
  "dark:bg-surface dark:border-line dark:text-fg-secondary dark:hover:bg-surface-hover " +
  "inline-flex items-center justify-center text-xs font-semibold";

export const Pagination: React.FC<PaginationProps> = ({
  page, totalPages, onPageChange, totalItems, pageSize,
  pageSizeOptions = PILIHAN_BAWAAN, onPageSizeChange,
}) => {
  // Tabel kosong tetap menampilkan pemilih jumlah baris kalau tersedia, supaya
  // pengaturannya tidak menghilang begitu hasil pencarian tidak ketemu.
  if (totalItems === 0 && !onPageSizeChange) return null;

  const awal = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const akhir = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col gap-3 border-t border-slate-200/60 px-5 py-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:border-line">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-semibold text-slate-500 dark:text-fg-muted">
          {totalItems === 0 ? "Tidak ada data" : `${awal}–${akhir} dari ${totalItems}`}
        </span>

        {onPageSizeChange && (
          <label className="flex items-center gap-2 font-semibold text-slate-500 dark:text-fg-muted">
            <span>Tampilkan</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="h-8 cursor-pointer rounded-lg border border-slate-200/90 bg-white/80 px-2 font-semibold text-slate-700 dark:border-line dark:bg-surface dark:text-fg-secondary"
              aria-label="Jumlah baris per halaman"
            >
              {pageSizeOptions.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <span>baris</span>
          </label>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center gap-1.5">
          <button onClick={() => onPageChange(1)} disabled={page <= 1} className={tombol} aria-label="Halaman pertama">
            <ChevronsLeft className="h-4 w-4" />
          </button>
          <button onClick={() => onPageChange(page - 1)} disabled={page <= 1} className={tombol} aria-label="Halaman sebelumnya">
            <ChevronLeft className="h-4 w-4" />
          </button>

          {nomorTampil(page, totalPages).map((n, i) =>
            n === "sela" ? (
              <span key={`sela-${i}`} className="px-1 text-slate-400 dark:text-fg-muted">…</span>
            ) : (
              <button
                key={n}
                onClick={() => onPageChange(n)}
                aria-current={n === page ? "page" : undefined}
                className={
                  n === page
                    ? "inline-flex h-8 min-w-8 items-center justify-center rounded-lg border border-blue-600 bg-blue-600 px-2 text-xs font-bold text-white"
                    : tombol
                }
              >
                {n}
              </button>
            ),
          )}

          <button onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} className={tombol} aria-label="Halaman berikutnya">
            <ChevronRight className="h-4 w-4" />
          </button>
          <button onClick={() => onPageChange(totalPages)} disabled={page >= totalPages} className={tombol} aria-label="Halaman terakhir">
            <ChevronsRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};

/** Deretan tombol nomor halaman untuk kaki tabel daftar (KerangkaDaftar dan
 *  panel-panel lama) — memakai `nomorTampil`, jadi seratus halaman tetap muat:
 *  1 … 4 5 6 … 100. Tombol sebelumnya/berikutnya tetap milik pemanggil. */
export function NomorHalaman({ halaman, totalHalaman, onPilih }: { halaman: number; totalHalaman: number; onPilih: (halaman: number) => void }) {
  return (
    <>
      {nomorTampil(halaman, totalHalaman).map((p, i) =>
        p === "sela" ? (
          <span key={`sela-${i}`} className="w-6 h-8 inline-flex items-end justify-center pb-1.5 text-xs font-bold text-slate-400 select-none">…</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPilih(p)}
            aria-current={halaman === p ? "page" : undefined}
            className={`min-w-8 h-8 px-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
              halaman === p
                ? "bg-accent-600 text-white shadow-xs"
                : "border border-slate-200/90 dark:border-line text-slate-700 dark:text-fg hover:bg-slate-50 dark:hover:bg-surface-hover"
            }`}
          >
            {p}
          </button>
        ),
      )}
    </>
  )
}
