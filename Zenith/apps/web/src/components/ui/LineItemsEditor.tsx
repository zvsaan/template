"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Trash2 } from "lucide-react";

import { rupiah } from "@/lib/format";
import { Badge } from "./Badge";

export interface LineItem {
  id: number;
  sku: string;
  nama: string;
  kategori: string;
  qty: number;
  harga: number;
  /** Diskon dalam persen, 0–100. */
  diskon: number;
}

export interface KatalogItem {
  sku: string;
  nama: string;
  kategori: string;
  harga: number;
}

export const barisKosong = (): LineItem => ({
  id: Date.now() + Math.floor(Math.random() * 1000),
  sku: "",
  nama: "",
  kategori: "",
  qty: 1,
  harga: 0,
  diskon: 0,
});

export const subtotalBaris = (b: LineItem) =>
  Math.round(b.qty * b.harga * (1 - b.diskon / 100));

// Kolom yang bisa diketik per baris, berurutan: Kode → Qty → Harga → Diskon.
const KOLOM = 4;

const kelasIsian =
  "w-full h-8.5 min-h-[34px] px-2 rounded-lg border border-slate-200 bg-white text-xs shadow-2xs outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/15 dark:border-line dark:bg-[var(--field-bg)] dark:text-fg";
const kepala =
  "px-2.5 py-2 text-left text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-fg-muted";
const sel = "px-2.5 py-1.5 align-middle";

/** Tabel isian rincian barang yang bisa diisi tanpa menyentuh mouse:
 *
 *    ketik kode → Enter → Qty → Enter → Harga → Enter → Diskon → Enter → baris baru
 *
 *  Tab berlaku sama seperti Enter, Shift+Tab mundur, Ctrl+D menghapus baris.
 *  Enter di kolom kode baris terakhir yang masih kosong keluar dari tabel. */
export function LineItemsEditor({
  lines,
  onChange,
  katalog,
  catatanHarga = "Harga diambil dari katalog produk dan tetap bisa diubah.",
}: {
  lines: LineItem[];
  onChange: (lines: LineItem[]) => void;
  katalog: KatalogItem[];
  catatanHarga?: string;
}) {
  const gridRef = useRef<HTMLDivElement>(null);

  // Tabel tidak pernah boleh kosong: baris baru lahir sendiri, jadi tanpa satu
  // baris pun pemakai kehilangan satu-satunya tempat mengetik.
  useEffect(() => {
    if (lines.length === 0) onChange([barisKosong()]);
  }, [lines.length, onChange]);

  const update = (id: number, patch: Partial<LineItem>) =>
    onChange(lines.map((l) => (l.id === id ? { ...l, ...patch } : l)));

  const pilihSku = (id: number, sku: string) => {
    const item = katalog.find((k) => k.sku.toLowerCase() === sku.toLowerCase());
    update(
      id,
      item
        ? {
            sku: item.sku,
            nama: item.nama,
            kategori: item.kategori,
            harga: item.harga,
          }
        : { sku, nama: "", kategori: "" },
    );
  };

  const fokus = useCallback((baris: number, kolom: number) => {
    const el = gridRef.current?.querySelector<HTMLInputElement>(
      `[data-cell="${baris}-${kolom}"]`,
    );
    el?.focus();
    el?.select();
  }, []);

  const keluarDariTabel = () => {
    const tabel = gridRef.current;
    if (!tabel) return;
    const wadah = tabel.closest("form, [data-isian-form]") ?? document.body;
    const berikutnya = Array.from(
      wadah.querySelectorAll<HTMLElement>(
        'input,select,textarea,button[role="combobox"]',
      ),
    ).find(
      (el) =>
        !(el as HTMLInputElement).disabled &&
        el.tabIndex !== -1 &&
        el.offsetParent !== null &&
        !tabel.contains(el) &&
        (tabel.compareDocumentPosition(el) &
          Node.DOCUMENT_POSITION_FOLLOWING) !==
          0,
    );
    berikutnya?.focus();
  };

  const maju = (baris: number, kolom: number, skuBaru?: string) => {
    const terakhir = baris === lines.length - 1;
    const sku = skuBaru ?? lines[baris]?.sku;
    if (terakhir && !sku) return keluarDariTabel();
    if (kolom < KOLOM - 1) return fokus(baris, kolom + 1);
    if (terakhir) onChange([...lines, barisKosong()]);
    requestAnimationFrame(() => fokus(baris + 1, 0));
  };

  const hapus = (id: number) => {
    const sisa = lines.filter((l) => l.id !== id);
    onChange(sisa.length ? sisa : [barisKosong()]);
  };

  const tombol =
    (baris: number, kolom: number, id: number) =>
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.defaultPrevented) return;
      if (e.key.toLowerCase() === "d" && e.ctrlKey) {
        e.preventDefault();
        hapus(id);
        requestAnimationFrame(() => fokus(Math.max(0, baris - 1), 0));
      } else if (e.key === "Tab" && e.shiftKey) {
        if (kolom > 0) {
          e.preventDefault();
          fokus(baris, kolom - 1);
        } else if (baris > 0) {
          e.preventDefault();
          fokus(baris - 1, KOLOM - 1);
        }
      } else if (
        (e.key === "Enter" || e.key === "Tab") &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        e.preventDefault();
        maju(baris, kolom);
      }
    };

  const terisi = lines.filter((l) => l.sku && l.nama);
  const total = lines.reduce((t, l) => t + subtotalBaris(l), 0);

  return (
    <div ref={gridRef}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead>
            <tr className="border-b border-slate-200/80 dark:border-line">
              <th className={`${kepala} w-10`}>No.</th>
              <th className={`${kepala} w-36`}>Kode</th>
              <th className={`${kepala} min-w-44`}>Nama</th>
              <th className={kepala}>Kategori</th>
              <th className={`${kepala} w-20`}>Qty</th>
              <th className={`${kepala} w-32`}>Harga</th>
              <th className={`${kepala} w-20`}>Disk %</th>
              <th className={`${kepala} text-right`}>Subtotal</th>
              <th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {lines.map((l, i) => (
              <tr
                key={l.id}
                className="border-b border-slate-100 last:border-0 dark:border-line/60"
              >
                <td className={`${sel} text-xs text-slate-500`}>{i + 1}</td>
                <td className={sel}>
                  <KodeInput
                    value={l.sku}
                    katalog={katalog}
                    data-cell={`${i}-0`}
                    onPick={(sku) => pilihSku(l.id, sku)}
                    onAdvance={(sku) => maju(i, 0, sku)}
                    onKeyDown={tombol(i, 0, l.id)}
                  />
                </td>
                <td
                  className={`${sel} text-xs font-medium text-slate-800 dark:text-fg`}
                >
                  {l.nama ||
                    (l.sku ? (
                      <span className="text-rose-500">Kode tidak dikenal</span>
                    ) : (
                      "—"
                    ))}
                </td>
                <td
                  className={`${sel} text-xs text-slate-500 dark:text-fg-muted`}
                >
                  {l.kategori || "—"}
                </td>
                <td className={sel}>
                  <AngkaInput
                    value={l.qty}
                    data-cell={`${i}-1`}
                    onValue={(qty) => update(l.id, { qty: Math.max(0, qty) })}
                    onKeyDown={tombol(i, 1, l.id)}
                  />
                </td>
                <td className={sel}>
                  <AngkaInput
                    value={l.harga}
                    ribuan
                    data-cell={`${i}-2`}
                    onValue={(harga) => update(l.id, { harga })}
                    onKeyDown={tombol(i, 2, l.id)}
                  />
                </td>
                <td className={sel}>
                  <AngkaInput
                    value={l.diskon}
                    data-cell={`${i}-3`}
                    onValue={(d) =>
                      update(l.id, { diskon: Math.min(100, Math.max(0, d)) })
                    }
                    onKeyDown={tombol(i, 3, l.id)}
                  />
                </td>
                <td
                  className={`${sel} text-right text-xs font-bold tabular-nums text-slate-900 dark:text-fg`}
                >
                  {rupiah(subtotalBaris(l))}
                </td>
                <td className={sel}>
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => hapus(l.id)}
                    className="rounded-lg p-1 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                    aria-label="Hapus baris"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
        <p className="text-[11px] text-slate-500 dark:text-fg-muted">
          {catatanHarga}
        </p>
        <div className="w-full max-w-xs space-y-1 rounded-xl bg-white p-2.5 text-xs dark:bg-surface">
          <div className="flex items-center justify-between">
            <span>Jumlah Baris</span>
            <Badge variant="secondary" size="sm">
              {terisi.length}
            </Badge>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-1 dark:border-line">
            <span className="font-bold">Total Detail</span>
            <strong className="tabular-nums text-accent-600 dark:text-accent-400">
              {rupiah(total)}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Kolom kode dengan saran dari katalog. Panah atas/bawah memilih saran,
 *  Enter memakai saran yang tersorot lalu maju ke Qty. */
function KodeInput({
  value,
  katalog,
  onPick,
  onAdvance,
  onKeyDown,
  ...rest
}: {
  value: string;
  katalog: KatalogItem[];
  onPick: (sku: string) => void;
  onAdvance: (sku: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  "data-cell": string;
}) {
  const [teks, setTeks] = useState(value);
  const [buka, setBuka] = useState(false);
  const [aktif, setAktif] = useState(0);
  const [posisi, setPosisi] = useState<{ left: number; top: number } | null>(
    null,
  );
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setTeks(value), [value]);

  // Daftar saran memakai posisi fixed: wadah tabel bisa digulir ke samping,
  // dan elemen absolute di dalamnya akan ikut terpotong.
  useEffect(() => {
    if (!buka) return;
    const ukur = () => {
      const r = inputRef.current?.getBoundingClientRect();
      if (r) setPosisi({ left: r.left, top: r.bottom + 4 });
    };
    ukur();
    window.addEventListener("scroll", ukur, true);
    window.addEventListener("resize", ukur);
    return () => {
      window.removeEventListener("scroll", ukur, true);
      window.removeEventListener("resize", ukur);
    };
  }, [buka]);

  const saran = useMemo(() => {
    const q = teks.trim().toLowerCase();
    if (!q) return katalog.slice(0, 6);
    return katalog
      .filter((k) => `${k.sku} ${k.nama}`.toLowerCase().includes(q))
      .slice(0, 6);
  }, [teks, katalog]);

  const pakai = (sku: string) => {
    setTeks(sku);
    setBuka(false);
    onPick(sku);
    return sku;
  };

  return (
    <div className="relative">
      <input
        {...rest}
        ref={inputRef}
        className={`${kelasIsian} font-mono uppercase`}
        value={teks}
        placeholder="Ketik kode"
        autoComplete="off"
        onFocus={() => setBuka(true)}
        onBlur={() => setTimeout(() => setBuka(false), 120)}
        onChange={(e) => {
          setTeks(e.target.value);
          setBuka(true);
          setAktif(0);
        }}
        onKeyDown={(e) => {
          if (buka && e.key === "ArrowDown") {
            e.preventDefault();
            setAktif((a) => Math.min(a + 1, saran.length - 1));
            return;
          }
          if (buka && e.key === "ArrowUp") {
            e.preventDefault();
            setAktif((a) => Math.max(a - 1, 0));
            return;
          }
          if (e.key === "Escape") {
            setBuka(false);
            return;
          }
          if (
            (e.key === "Enter" || (e.key === "Tab" && !e.shiftKey)) &&
            !e.ctrlKey
          ) {
            e.preventDefault();
            const q = teks.trim();
            const persis = katalog.find(
              (k) => k.sku.toLowerCase() === q.toLowerCase(),
            );
            const sku = !q
              ? ""
              : persis
                ? pakai(persis.sku)
                : buka && saran[aktif]
                  ? pakai(saran[aktif].sku)
                  : pakai(q.toUpperCase());
            onAdvance(sku);
            return;
          }
          onKeyDown(e);
        }}
      />
      {buka && posisi && saran.length > 0 && (
        <ul
          style={{ left: posisi.left, top: posisi.top }}
          className="fixed z-[60] w-80 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-xl dark:border-line dark:bg-surface"
        >
          {saran.map((k, i) => (
            <li
              key={k.sku}
              onMouseDown={(e) => {
                e.preventDefault();
                onAdvance(pakai(k.sku));
              }}
              onMouseEnter={() => setAktif(i)}
              className={`flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-xs ${i === aktif ? "bg-accent-50 dark:bg-accent-500/10" : ""}`}
            >
              <span className="w-16 shrink-0 font-mono text-[10px] font-semibold text-slate-500">
                {k.sku}
              </span>
              <span className="flex-1 truncate text-slate-800 dark:text-fg">
                {k.nama}
              </span>
              <span className="tabular-nums text-slate-400">
                {rupiah(k.harga)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Isian angka polos. `ribuan` menampilkan pemisah ribuan selama tidak difokus. */
function AngkaInput({
  value,
  onValue,
  ribuan,
  onKeyDown,
  ...rest
}: {
  value: number;
  onValue: (n: number) => void;
  ribuan?: boolean;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  "data-cell": string;
}) {
  const [fokus, setFokus] = useState(false);
  const tampil =
    ribuan && !fokus ? value.toLocaleString("id-ID") : String(value);
  return (
    <input
      {...rest}
      inputMode="numeric"
      className={`${kelasIsian} text-right tabular-nums`}
      value={tampil}
      onFocus={(e) => {
        setFokus(true);
        requestAnimationFrame(() => e.target.select());
      }}
      onBlur={() => setFokus(false)}
      onChange={(e) =>
        onValue(Number(e.target.value.replace(/[^\d]/g, "")) || 0)
      }
      onKeyDown={onKeyDown}
    />
  );
}
