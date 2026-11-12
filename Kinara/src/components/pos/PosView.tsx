"use client";

import { useMemo, useState } from "react";
import { Banknote, CheckCircle2, CreditCard, Minus, Package, Plus, QrCode, Search, ShoppingCart, Trash2, Wallet } from "lucide-react";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import EmptyState from "@/components/ui/feedback/EmptyState";
import CurrencyInput from "@/components/ui/input/CurrencyInput";
import TextInput from "@/components/ui/input/TextInput";
import { ModalDialog } from "@/components/ui/modal";
import Select from "@/components/ui/select/Select";
import { useToast } from "@/components/ui/toast/ToastContext";
import { pelanggan } from "@/data/customers";
import { PPN } from "@/data/orders";
import { kategoriProduk, produk, type Produk } from "@/data/products";
import { formatRupiah } from "@/lib/format";

type ItemKeranjang = { produk: Produk; qty: number };
type Metode = "Tunai" | "QRIS" | "Transfer Bank" | "Kartu Debit";

const metodeBayar: { id: Metode; icon: typeof Banknote }[] = [
  { id: "Tunai", icon: Banknote },
  { id: "QRIS", icon: QrCode },
  { id: "Transfer Bank", icon: Wallet },
  { id: "Kartu Debit", icon: CreditCard },
];

const opsiPelanggan = [
  { value: "umum", label: "Pelanggan Umum" },
  ...pelanggan.map((p) => ({ value: p.id, label: p.nama, desc: p.perusahaan ?? p.kota })),
];

/** Nominal uang tunai cepat: pas, lalu dibulatkan ke pecahan umum. */
function nominalCepat(total: number) {
  const pecahan = [10_000, 50_000, 100_000];
  const hasil = new Set<number>([total]);
  pecahan.forEach((p) => hasil.add(Math.ceil(total / p) * p));
  return [...hasil].sort((a, b) => a - b).slice(0, 4);
}

export default function PosView() {
  const toast = useToast();
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [keranjang, setKeranjang] = useState<ItemKeranjang[]>([]);
  const [pelangganId, setPelangganId] = useState("umum");
  const [diskonPersen, setDiskonPersen] = useState(0);
  const [bayarOpen, setBayarOpen] = useState(false);
  const [metode, setMetode] = useState<Metode>("Tunai");
  const [diterima, setDiterima] = useState(0);
  const [struk, setStruk] = useState<{ nomor: string; total: number; kembali: number; metode: Metode } | null>(null);

  const daftar = useMemo(() => {
    const q = cari.trim().toLowerCase();
    return produk.filter(
      (p) => p.aktif && (kategori === "Semua" || p.kategori === kategori) && (!q || `${p.nama} ${p.sku}`.toLowerCase().includes(q)),
    );
  }, [cari, kategori]);

  const qtyDi = (id: string) => keranjang.find((k) => k.produk.id === id)?.qty ?? 0;

  const tambah = (p: Produk) => {
    if (qtyDi(p.id) >= p.stok) {
      toast.warning(`Stok ${p.nama} tersisa ${p.stok} ${p.satuan}.`, "Stok tidak cukup");
      return;
    }
    setKeranjang((k) =>
      k.some((i) => i.produk.id === p.id) ? k.map((i) => (i.produk.id === p.id ? { ...i, qty: i.qty + 1 } : i)) : [...k, { produk: p, qty: 1 }],
    );
  };

  const ubahQty = (id: string, delta: number) =>
    setKeranjang((k) =>
      k
        .map((i) => (i.produk.id === id ? { ...i, qty: Math.min(i.produk.stok, i.qty + delta) } : i))
        .filter((i) => i.qty > 0),
    );

  const subtotal = keranjang.reduce((t, i) => t + i.produk.harga * i.qty, 0);
  const diskon = Math.round((subtotal * diskonPersen) / 100);
  const pajak = Math.round((subtotal - diskon) * PPN);
  const total = subtotal - diskon + pajak;
  const jumlahItem = keranjang.reduce((t, i) => t + i.qty, 0);
  const kembali = diterima - total;
  const bisaBayar = metode !== "Tunai" || diterima >= total;

  const reset = () => {
    setKeranjang([]);
    setDiskonPersen(0);
    setPelangganId("umum");
  };

  const selesaikan = () => {
    setStruk({ nomor: `POS-${String(Date.now()).slice(-6)}`, total, kembali: metode === "Tunai" ? kembali : 0, metode });
    setBayarOpen(false);
    reset();
  };

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_400px]">
      {/* ── Katalog ── */}
      <div className="min-w-0 rounded-2xl border border-(--border-default) bg-(--surface-card) p-4 sm:p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <TextInput value={cari} onChange={setCari} placeholder="Cari nama produk atau SKU..." startIcon={<Search className="h-4 w-4" />} />
          </div>
          <span className="text-sm text-(--text-caption)">{daftar.length} produk</span>
        </div>
        <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
          {["Semua", ...kategoriProduk].map((k) => (
            <Button key={k} variant="chip" size="sm" active={kategori === k} onClick={() => setKategori(k)} className="shrink-0">
              {k}
            </Button>
          ))}
        </div>

        {daftar.length === 0 ? (
          <EmptyState icon={<Package className="h-6 w-6" />} title="Produk tidak ditemukan" description="Coba kata kunci atau kategori lain." />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-4">
            {daftar.map((p) => {
              const habis = p.stok === 0;
              const diKeranjang = qtyDi(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={habis}
                  onClick={() => tambah(p)}
                  className={`group relative flex flex-col rounded-xl border p-3 text-left transition-all ${
                    diKeranjang
                      ? "border-(--color-primary) bg-(--color-primary-light)"
                      : "border-(--border-default) hover:-translate-y-0.5 hover:border-(--color-primary) hover:shadow-theme-md"
                  } disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0`}
                >
                  {diKeranjang > 0 && (
                    <span className="absolute right-2 top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-(--color-primary) px-1.5 text-xs font-bold text-white">
                      {diKeranjang}
                    </span>
                  )}
                  <span className="mb-3 flex aspect-[4/3] items-center justify-center rounded-lg bg-(--surface-muted) text-2xl font-bold text-(--color-primary)">
                    {p.nama.charAt(0)}
                  </span>
                  <span className="text-xs text-(--text-caption)">{p.sku}</span>
                  <span className="line-clamp-2 min-h-10 text-sm font-medium text-(--text-heading)">{p.nama}</span>
                  <span className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold tabular-nums text-(--color-primary)">{formatRupiah(p.harga)}</span>
                  </span>
                  <span className={`mt-1 text-xs ${habis ? "text-red-500" : p.stok < p.stokMinimum ? "text-amber-600" : "text-(--text-caption)"}`}>
                    {habis ? "Stok habis" : `Stok ${p.stok} ${p.satuan}`}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Keranjang ── */}
      <div className="flex flex-col rounded-2xl border border-(--border-default) bg-(--surface-card) xl:sticky xl:top-24 xl:max-h-[calc(100vh-7.5rem)]">
        <div className="flex items-center justify-between border-b border-(--border-light) p-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-(--color-primary)" />
            <h3 className="font-semibold text-(--text-heading)">Keranjang</h3>
            <Badge size="sm" color="primary">{jumlahItem} item</Badge>
          </div>
          {keranjang.length > 0 && (
            <button onClick={reset} className="text-sm font-medium text-red-500 hover:underline">
              Kosongkan
            </button>
          )}
        </div>

        <div className="border-b border-(--border-light) p-4">
          <Select options={opsiPelanggan} value={pelangganId} onChange={(v) => setPelangganId(v as string)} searchable size="sm" />
        </div>

        <div className="custom-scrollbar min-h-48 flex-1 overflow-y-auto p-4">
          {keranjang.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center text-sm text-(--text-caption)">
              <ShoppingCart className="mb-3 h-10 w-10 text-(--text-muted)" />
              Klik produk untuk menambahkannya ke keranjang.
            </div>
          ) : (
            <ul className="space-y-3">
              {keranjang.map(({ produk: p, qty }) => (
                <li key={p.id} className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-(--text-heading)">{p.nama}</p>
                    <p className="text-xs tabular-nums text-(--text-caption)">
                      {formatRupiah(p.harga)} × {qty}
                    </p>
                  </div>
                  <div className="flex items-center rounded-lg border border-(--border-default)">
                    <button onClick={() => ubahQty(p.id, -1)} className="flex h-8 w-8 items-center justify-center text-(--text-body) hover:text-(--color-primary)" aria-label="Kurangi">
                      {qty === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                    </button>
                    <span className="w-7 text-center text-sm font-semibold tabular-nums">{qty}</span>
                    <button onClick={() => ubahQty(p.id, 1)} className="flex h-8 w-8 items-center justify-center text-(--text-body) hover:text-(--color-primary)" aria-label="Tambah">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="w-24 text-right text-sm font-semibold tabular-nums text-(--text-heading)">{formatRupiah(p.harga * qty)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3 border-t border-(--border-light) p-4">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-(--text-caption)">Diskon</span>
            <div className="flex gap-1.5">
              {[0, 5, 10, 15].map((d) => (
                <Button key={d} variant="chip" size="sm" active={diskonPersen === d} onClick={() => setDiskonPersen(d)}>
                  {d}%
                </Button>
              ))}
            </div>
          </div>
          <dl className="space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-(--text-caption)">Subtotal</dt><dd className="tabular-nums">{formatRupiah(subtotal)}</dd></div>
            {diskon > 0 && <div className="flex justify-between"><dt className="text-(--text-caption)">Diskon {diskonPersen}%</dt><dd className="tabular-nums text-red-500">−{formatRupiah(diskon)}</dd></div>}
            <div className="flex justify-between"><dt className="text-(--text-caption)">PPN {PPN * 100}%</dt><dd className="tabular-nums">{formatRupiah(pajak)}</dd></div>
            <div className="flex justify-between border-t border-dashed border-(--border-default) pt-2 text-base font-bold text-(--text-heading)">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatRupiah(total)}</dd>
            </div>
          </dl>
          <Button
            fullWidth
            size="lg"
            sheen
            disabled={keranjang.length === 0}
            onClick={() => {
              setDiterima(0);
              setMetode("Tunai");
              setBayarOpen(true);
            }}
          >
            Bayar {total > 0 && formatRupiah(total)}
          </Button>
        </div>
      </div>

      {/* ── Pembayaran ── */}
      <ModalDialog
        isOpen={bayarOpen}
        onClose={() => setBayarOpen(false)}
        title="Pembayaran"
        description={`${jumlahItem} item · ${opsiPelanggan.find((o) => o.value === pelangganId)?.label}`}
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setBayarOpen(false)}>Batal</Button>
            <Button disabled={!bisaBayar} onClick={selesaikan}>Selesaikan Transaksi</Button>
          </div>
        }
      >
        <div className="space-y-5">
          <div className="rounded-xl bg-(--color-primary-light) p-4 text-center">
            <p className="text-sm text-(--text-caption)">Total Tagihan</p>
            <p className="text-3xl font-bold tabular-nums text-(--color-primary)">{formatRupiah(total)}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {metodeBayar.map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setMetode(id)}
                className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-xs font-medium transition-colors ${
                  metode === id ? "border-(--color-primary) bg-(--color-primary-light) text-(--color-primary)" : "border-(--border-default) text-(--text-body) hover:border-(--color-primary)"
                }`}
              >
                <Icon className="h-5 w-5" />
                {id}
              </button>
            ))}
          </div>
          {metode === "Tunai" ? (
            <div className="space-y-3">
              <CurrencyInput label="Uang Diterima" value={diterima} onChange={setDiterima} />
              <div className="flex flex-wrap gap-2">
                {nominalCepat(total).map((n) => (
                  <Button key={n} variant="outline" size="sm" onClick={() => setDiterima(n)}>
                    {n === total ? "Uang Pas" : formatRupiah(n)}
                  </Button>
                ))}
              </div>
              <div className="flex justify-between rounded-xl bg-(--surface-muted) p-4 text-sm">
                <span className="text-(--text-caption)">Kembalian</span>
                <span className={`text-lg font-bold tabular-nums ${kembali < 0 ? "text-red-500" : "text-emerald-600"}`}>
                  {kembali < 0 ? `Kurang ${formatRupiah(-kembali)}` : formatRupiah(kembali)}
                </span>
              </div>
            </div>
          ) : (
            <p className="rounded-xl bg-(--surface-muted) p-4 text-center text-sm text-(--text-caption)">
              Konfirmasi pembayaran {metode} sudah diterima, lalu selesaikan transaksi.
            </p>
          )}
        </div>
      </ModalDialog>

      {/* ── Struk ── */}
      <ModalDialog isOpen={struk !== null} onClose={() => setStruk(null)} size="sm" footer={<Button fullWidth onClick={() => setStruk(null)}>Transaksi Baru</Button>}>
        {struk && (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
            <h3 className="mt-3 text-lg font-semibold text-(--text-heading)">Transaksi Berhasil</h3>
            <p className="text-sm text-(--text-caption)">{struk.nomor} · {struk.metode}</p>
            <dl className="mt-5 space-y-2 rounded-xl bg-(--surface-muted) p-4 text-sm">
              <div className="flex justify-between"><dt className="text-(--text-caption)">Total</dt><dd className="font-semibold tabular-nums">{formatRupiah(struk.total)}</dd></div>
              {struk.metode === "Tunai" && (
                <div className="flex justify-between"><dt className="text-(--text-caption)">Kembalian</dt><dd className="font-semibold tabular-nums text-emerald-600">{formatRupiah(struk.kembali)}</dd></div>
              )}
            </dl>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
