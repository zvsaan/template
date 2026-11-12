"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calculator,
  Check,
  Download,
  FileSpreadsheet,
  ListOrdered,
  Receipt,
  Save,
  ShoppingBag,
  Trash2,
  Upload,
  Wallet,
} from "lucide-react";
import { PPN, type Product } from "@zenith/shared";

import {
  CurrencyInput,
  DatePicker,
  Input,
  Select,
  Textarea,
  TombolPintasan,
  useConfirm,
  useToast,
} from "@/components/ui";
import {
  LineItemsEditor,
  barisKosong,
  subtotalBaris,
  type LineItem,
} from "@/components/ui/LineItemsEditor";
import { useHotkey } from "@/hooks/useHotkey";
import { DEMO_TODAY } from "@/data/collaboration";
import { enterMaju } from "@/lib/enter-maju";
import { rupiah } from "@/lib/format";
import { terbilangRupiah } from "@/lib/terbilang";
import type { ClientRow } from "@/services/clients";

const TERMIN = [
  { value: "0", label: "Tunai" },
  { value: "14", label: "Net 14 hari" },
  { value: "30", label: "Net 30 hari" },
  { value: "60", label: "Net 60 hari" },
];

const tambahHari = (ymd: string, hari: number) => {
  const [y, m, d] = ymd.split("-").map(Number);
  const t = new Date(y, m - 1, d + hari);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
};

const Judul = ({
  icon: Icon,
  children,
  catatan,
}: {
  icon: typeof Wallet;
  children: React.ReactNode;
  catatan?: string;
}) => (
  <div className="flex items-center gap-1.5">
    <div className="rounded-md bg-accent-50 p-1 text-accent-600 dark:bg-accent-950/50 dark:text-accent-400">
      <Icon className="h-3.5 w-3.5 stroke-[2.5]" />
    </div>
    <h2 className="text-xs font-bold text-slate-800 sm:text-sm dark:text-fg">
      {children}
    </h2>
    {catatan && (
      <span className="hidden text-[11px] text-slate-500 sm:inline dark:text-fg-muted">
        — {catatan}
      </span>
    )}
  </div>
);

const BarisResume = ({
  label,
  nilai,
  redup,
}: {
  label: string;
  nilai: string;
  redup?: boolean;
}) => (
  <div
    className={`flex items-center justify-between ${redup ? "text-slate-500 dark:text-fg-muted" : "text-slate-700 dark:text-fg-secondary"}`}
  >
    <span>{label}</span>
    <span className="tabular-nums">{nilai}</span>
  </div>
);

const tombolGaris =
  "flex items-center gap-1 rounded-lg border bg-white px-3 py-1.5 text-xs font-semibold shadow-2xs transition-all cursor-pointer disabled:opacity-50 dark:bg-surface";

/** Form pesanan bergaya CB: satu kartu padat, rincian barang diketik di tabel
 *  (Enter maju, baris baru muncul sendiri), ringkasan dan tombol simpan di bar
 *  bawah. Ctrl+S simpan draft, Ctrl+Enter simpan lalu proses. */
export function OrderForm({
  clients,
  products,
}: {
  clients: ClientRow[];
  products: Product[];
}) {
  const router = useRouter();
  const toast = useToast();
  const confirm = useConfirm();
  const fileRef = useRef<HTMLInputElement>(null);

  const [tanggal, setTanggal] = useState(DEMO_TODAY);
  const [klienId, setKlienId] = useState("");
  const [noPo, setNoPo] = useState("");
  const [baris, setBaris] = useState<LineItem[]>([barisKosong()]);
  const [termin, setTermin] = useState("30");
  const [uangMuka, setUangMuka] = useState(0);
  const [ongkir, setOngkir] = useState(0);
  const [catatan, setCatatan] = useState("");
  const [galat, setGalat] = useState<string | null>(null);
  const [galatImport, setGalatImport] = useState<string[]>([]);

  const katalog = useMemo(
    () =>
      products.map((p) => ({
        sku: p.sku,
        nama: p.nama,
        kategori: p.kategori,
        harga: p.harga,
      })),
    [products],
  );
  const ubahBaris = useCallback((b: LineItem[]) => setBaris(b), []);

  const terisi = baris.filter((b) => b.sku && b.nama);
  const kotor = terisi.reduce((t, b) => t + b.qty * b.harga, 0);
  const subtotal = terisi.reduce((t, b) => t + subtotalBaris(b), 0);
  const diskon = kotor - subtotal;
  const pajak = Math.round(subtotal * PPN);
  const grandTotal = subtotal + pajak + ongkir;
  const sisa = Math.max(0, grandTotal - uangMuka);
  const jatuhTempo = tambahHari(tanggal, Number(termin));
  const statusBayar =
    uangMuka <= 0
      ? "Belum Dibayar"
      : uangMuka >= grandTotal
        ? "Lunas"
        : "Sebagian";

  const simpan = (proses: boolean) => {
    if (!klienId) return setGalat("Klien wajib dipilih");
    if (terisi.length === 0)
      return setGalat("Rincian barang wajib diisi minimal satu baris");
    const tidakDikenal = baris.filter((b) => b.sku && !b.nama);
    if (tidakDikenal.length)
      return setGalat(
        `Kode tidak dikenal: ${tidakDikenal.map((b) => b.sku).join(", ")}`,
      );
    setGalat(null);
    toast.success(
      proses
        ? "Pesanan disimpan dan diproses (demo)"
        : "Draft pesanan tersimpan (demo)",
    );
    router.push("/pesanan");
  };

  const kosongkan = async () => {
    const ok = await confirm({
      title: "Kosongkan form?",
      message: "Semua isian akan dihapus.",
      confirmLabel: "Kosongkan",
      tone: "danger",
    });
    if (!ok) return;
    setKlienId("");
    setNoPo("");
    setBaris([barisKosong()]);
    setUangMuka(0);
    setOngkir(0);
    setCatatan("");
    setGalat(null);
  };

  useHotkey({ key: "s", ctrl: true, allowInEditable: true }, () =>
    simpan(false),
  );
  useHotkey({ key: "Enter", ctrl: true, allowInEditable: true }, () =>
    simpan(true),
  );

  // Template dan unggahan memakai CSV supaya bisa dibuka Excel tanpa pustaka tambahan.
  const unduhTemplate = () => {
    const isi = [
      "kode,qty,harga,diskon",
      ...products.slice(0, 2).map((p) => `${p.sku},1,${p.harga},0`),
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([isi], { type: "text/csv" }));
    a.download = "template-rincian-pesanan.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const unggah = async (file: File) => {
    const baris = (await file.text())
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(1);
    const galat: string[] = [];
    const hasil: LineItem[] = [];
    baris.forEach((l, i) => {
      const [kode, qty, harga, disk] = l.split(/[;,]/).map((s) => s.trim());
      const item = katalog.find(
        (k) => k.sku.toLowerCase() === (kode ?? "").toLowerCase(),
      );
      if (!item)
        return galat.push(
          `Baris ${i + 2}: kode "${kode}" tidak ada di katalog`,
        );
      if (!(Number(qty) > 0))
        return galat.push(`Baris ${i + 2}: qty harus lebih dari 0`);
      hasil.push({
        ...barisKosong(),
        id: Date.now() + i,
        ...item,
        qty: Number(qty),
        harga: Number(harga) || item.harga,
        diskon: Number(disk) || 0,
      });
    });
    setGalatImport(galat);
    if (!galat.length && hasil.length) {
      setBaris(hasil);
      toast.success(`${hasil.length} baris dimuat dari file`);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Kop halaman */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/pesanan"
            aria-label="Kembali"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-700 shadow-2xs hover:bg-slate-50 dark:border-line dark:bg-surface dark:text-fg dark:hover:bg-surface-hover"
          >
            <ArrowLeft className="h-4 w-4 stroke-[2.5]" />
          </Link>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-100/80 text-accent-600 shadow-2xs dark:bg-accent-950/50 dark:text-accent-400">
            <ShoppingBag className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-fg">
              Tambah Pesanan
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-fg-muted">
              Ketik kode produk, tekan Enter, baris berikutnya muncul sendiri.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 self-end sm:self-auto">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-semibold text-slate-700 dark:text-fg">
              No. Pesanan
            </span>
            <span className="text-slate-400">:</span>
            <span className="font-mono font-bold text-accent-600 dark:text-accent-400">
              SO-2610-019
            </span>
          </div>
          <TombolPintasan
            daftar={[
              {
                tombol: ["Enter"],
                arti: "Maju ke isian berikutnya; di rincian membuat baris baru",
              },
              {
                tombol: ["Shift", "Tab"],
                arti: "Mundur satu isian di rincian",
              },
              { tombol: ["Ctrl", "D"], arti: "Hapus baris rincian" },
              { tombol: ["Ctrl", "S"], arti: "Simpan sebagai draft" },
              { tombol: ["Ctrl", "Enter"], arti: "Simpan lalu proses" },
            ]}
          />
        </div>
      </div>

      <div
        data-isian-form
        onKeyDown={enterMaju()}
        className="min-w-0 rounded-xl border border-slate-200/80 bg-white shadow-2xs dark:border-line dark:bg-surface"
      >
        {/* Impor CSV */}
        <div className="space-y-2 px-3.5 pt-3.5 sm:px-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-slate-200 px-3 py-2 dark:border-line">
            <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-fg-muted">
              <FileSpreadsheet className="h-4 w-4 text-accent-600 dark:text-accent-400" />
              Pesanan panjang? Isi template di Excel lalu upload — rincian
              terisi sendiri.
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                tabIndex={-1}
                onClick={unduhTemplate}
                className={`${tombolGaris} h-8 border-accent-600 text-accent-600 hover:bg-accent-50 dark:text-accent-400`}
              >
                <Download className="h-3.5 w-3.5" /> Download Template
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={() => fileRef.current?.click()}
                className={`${tombolGaris} h-8 border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-line dark:text-fg`}
              >
                <Upload className="h-3.5 w-3.5" /> Upload CSV
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                tabIndex={-1}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) unggah(f);
                  e.target.value = "";
                }}
              />
            </div>
          </div>
          {galatImport.length > 0 && (
            <div className="rounded-xl border border-rose-200/70 bg-rose-50 px-3 py-2 text-[11px] text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold">
                  File belum bisa dipakai — betulkan {galatImport.length} hal
                  ini lalu upload ulang:
                </p>
                <button
                  type="button"
                  onClick={() => setGalatImport([])}
                  className="font-semibold underline"
                >
                  Tutup
                </button>
              </div>
              <ul className="mt-1 max-h-40 list-disc space-y-0.5 overflow-auto pl-4">
                {galatImport.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Kop transaksi */}
        <div className="grid grid-cols-1 gap-3.5 p-3.5 sm:grid-cols-2 sm:p-4 lg:grid-cols-3">
          <DatePicker
            label="Tanggal"
            required
            sizeVariant="sm"
            value={tanggal}
            onValueChange={setTanggal}
          />
          <Select
            label="Klien"
            required
            searchable
            sizeVariant="sm"
            placeholder="Ketik nama atau perusahaan klien"
            options={clients.map((c) => ({
              value: c.id,
              label: `${c.perusahaan} — ${c.nama}`,
            }))}
            value={klienId}
            onChange={setKlienId}
          />
          <Input
            label="No. PO Klien"
            sizeVariant="sm"
            placeholder="Nomor dari PO klien (opsional)"
            value={noPo}
            onChange={(e) => setNoPo(e.target.value)}
          />
        </div>

        {/* Rincian */}
        <div className="space-y-2.5 px-3.5 pb-3.5 sm:px-4">
          <Judul
            icon={ListOrdered}
            catatan="ketik kode lalu tekan Enter, baris berikutnya muncul sendiri"
          >
            Rincian Produk
          </Judul>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 sm:p-3 dark:border-line dark:bg-surface-hover/40">
            <LineItemsEditor
              lines={baris}
              onChange={ubahBaris}
              katalog={katalog}
            />
          </div>
        </div>

        {/* Pembayaran */}
        <div className="space-y-2.5 px-3.5 pb-3.5 sm:px-4">
          <div className="flex items-center gap-2">
            <Judul icon={Wallet}>Pembayaran</Judul>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                statusBayar === "Lunas"
                  ? "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400"
                  : "border-amber-200/80 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400"
              }`}
            >
              {statusBayar === "Lunas"
                ? "Lunas"
                : termin === "0"
                  ? "Tunai"
                  : "Tempo"}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 sm:grid-cols-2 sm:p-3 lg:grid-cols-3 dark:border-line dark:bg-surface-hover/40">
            <div>
              <Select
                label="Termin"
                sizeVariant="sm"
                options={TERMIN}
                value={termin}
                onChange={setTermin}
              />
              <p className="mt-1 text-[10px] text-slate-500 dark:text-fg-muted">
                Jatuh tempo {jatuhTempo.split("-").reverse().join("/")}
              </p>
            </div>
            <CurrencyInput
              label="Ongkos Kirim"
              sizeVariant="sm"
              value={ongkir}
              onChange={setOngkir}
            />
            <div className="flex items-end gap-1.5 self-start">
              <div className="flex-1">
                <CurrencyInput
                  label="Dibayar Sekarang / Uang Muka"
                  sizeVariant="sm"
                  value={uangMuka}
                  onChange={setUangMuka}
                />
              </div>
              <button
                type="button"
                tabIndex={-1}
                disabled={grandTotal === 0}
                onClick={() => setUangMuka(grandTotal)}
                className="h-10 shrink-0 rounded-lg border border-accent-600 bg-white px-2 text-[11px] font-semibold text-accent-600 hover:bg-accent-50 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-surface dark:text-accent-400"
              >
                Lunasi
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500 sm:col-span-2 lg:col-span-3 dark:text-fg-muted">
              <strong className="font-semibold text-slate-600 dark:text-fg-secondary">
                Dibayar Sekarang
              </strong>{" "}
              diisi uang yang diterima hari ini — uang muka, sebagian, atau
              lunas sekaligus. Sisanya otomatis menjadi piutang klien dengan
              jatuh tempo sesuai termin.
            </p>
          </div>
        </div>

        {/* Resume */}
        <div className="px-3.5 pb-3.5 sm:px-4">
          <div className="overflow-hidden rounded-xl border border-accent-100 bg-[var(--accent-50)] text-xs dark:border-line dark:bg-surface-hover/40">
            <div className="flex items-center gap-1.5 border-b border-accent-100 px-3 py-2 dark:border-line">
              <Receipt className="h-3.5 w-3.5 text-accent-600 dark:text-accent-400" />
              <h2 className="text-xs font-bold text-slate-800 dark:text-fg">
                Resume Pesanan
              </h2>
            </div>
            <div className="space-y-1 px-3 py-2">
              <BarisResume label="Total Kotor" nilai={rupiah(kotor)} />
              <BarisResume label="Diskon" nilai={`− ${rupiah(diskon)}`} redup />
              <BarisResume
                label={`PPN ${PPN * 100}%`}
                nilai={rupiah(pajak)}
                redup
              />
              <BarisResume label="Ongkos Kirim" nilai={rupiah(ongkir)} redup />
              <div className="mt-1 flex items-center justify-between border-t border-accent-200/70 pt-1.5 dark:border-line">
                <span className="font-bold text-slate-800 dark:text-fg">
                  Grand Total
                </span>
                <span className="text-sm font-black tabular-nums text-accent-600 dark:text-accent-400">
                  {rupiah(grandTotal)}
                </span>
              </div>
              <BarisResume
                label="Dibayar Sekarang"
                nilai={`− ${rupiah(Math.min(uangMuka, grandTotal))}`}
                redup
              />
              <div className="flex items-center justify-between font-semibold text-slate-800 dark:text-fg">
                <span>Sisa Piutang</span>
                <span className="tabular-nums">{rupiah(sisa)}</span>
              </div>
            </div>
            <div className="border-t border-accent-100 bg-white/60 px-3 py-2 dark:border-line dark:bg-surface/40">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-fg-muted">
                Terbilang
              </p>
              <p className="mt-0.5 text-[11px] font-medium italic text-slate-700 dark:text-fg-secondary">
                {terbilangRupiah(grandTotal)}
              </p>
            </div>
          </div>
        </div>

        {/* Catatan */}
        <div className="px-3.5 pb-3.5 sm:px-4">
          <Textarea
            label="Catatan"
            placeholder="Catatan untuk klien (opsional)..."
            rows={2}
            sizeVariant="sm"
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
          />
        </div>

        {galat && (
          <p className="mx-3.5 mb-3.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 sm:mx-4 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
            {galat}
          </p>
        )}

        {/* Bar bawah */}
        <div className="flex flex-col justify-between gap-3 rounded-b-xl border-t border-slate-200/80 bg-slate-50/40 p-3 sm:p-3.5 md:flex-row md:items-center dark:border-line dark:bg-surface/30">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-100/80 text-accent-600 shadow-2xs dark:bg-accent-950/50 dark:text-accent-400">
              <Calculator className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-fg-muted">
                Grand Total · {terisi.length} baris
              </p>
              <p className="text-base font-bold leading-tight tracking-tight text-accent-600 sm:text-lg dark:text-accent-400">
                {rupiah(grandTotal)}
              </p>
            </div>
          </div>
          <div className="flex w-full items-center justify-end gap-2 md:w-auto">
            <button
              type="button"
              tabIndex={-1}
              onClick={kosongkan}
              aria-label="Kosongkan form"
              className="mr-auto rounded-lg border border-slate-200/80 bg-white p-1.5 text-slate-500 shadow-2xs hover:border-rose-300 hover:text-rose-600 md:mr-0 dark:border-line dark:bg-surface"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => simpan(false)}
              className={`${tombolGaris} border-accent-600 px-3.5 text-accent-600 hover:bg-accent-50 dark:text-accent-400`}
            >
              <Save className="h-3.5 w-3.5" /> Simpan Draft{" "}
              <span className="font-mono text-[9px] font-normal opacity-80">
                (Ctrl+S)
              </span>
            </button>
            <button
              type="button"
              onClick={() => simpan(true)}
              className="flex cursor-pointer items-center gap-1 rounded-lg bg-accent-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-accent-700"
            >
              <Check className="h-3.5 w-3.5" /> Simpan & Proses{" "}
              <span className="font-mono text-[9px] font-normal opacity-80">
                (Ctrl+Enter)
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
