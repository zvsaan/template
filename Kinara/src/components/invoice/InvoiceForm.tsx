"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import DatePicker from "@/components/ui/datepicker/DatePicker";
import NumberInput from "@/components/ui/input/NumberInput";
import Textarea from "@/components/ui/input/Textarea";
import Select from "@/components/ui/select/Select";
import { useToast } from "@/components/ui/toast/ToastContext";
import { pelanggan } from "@/data/customers";
import { PPN } from "@/data/orders";
import { produk, produkById } from "@/data/products";
import { formatRupiah } from "@/lib/format";

type Baris = { key: number; produkId: string; qty: number; diskon: number };

const opsiPelanggan = pelanggan.map((p) => ({ value: p.id, label: p.nama, desc: p.perusahaan ?? p.kota }));
const opsiProduk = produk.filter((p) => p.aktif).map((p) => ({ value: p.id, label: p.nama, desc: `${p.sku} · ${formatRupiah(p.harga)}` }));

/** Form buat invoice dengan baris item dinamis; total dihitung langsung. */
export default function InvoiceForm() {
  const router = useRouter();
  const toast = useToast();
  const [pelangganId, setPelangganId] = useState("");
  const [baris, setBaris] = useState<Baris[]>([{ key: 1, produkId: "", qty: 1, diskon: 0 }]);

  const ubah = (key: number, patch: Partial<Baris>) => setBaris((b) => b.map((r) => (r.key === key ? { ...r, ...patch } : r)));
  const subtotalBaris = (r: Baris) => Math.round((produkById(r.produkId)?.harga ?? 0) * r.qty * (1 - r.diskon / 100));

  const subtotal = baris.reduce((t, r) => t + subtotalBaris(r), 0);
  const pajak = Math.round(subtotal * PPN);

  const simpan = (draft: boolean) => {
    if (!pelangganId || baris.every((r) => !r.produkId)) {
      toast.error("Pilih pelanggan dan minimal satu produk.");
      return;
    }
    toast.success(draft ? "Invoice disimpan sebagai draft" : "Invoice diterbitkan dan dikirim", "Berhasil");
    router.push("/invoices");
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <div className="space-y-6 xl:col-span-2">
        <ComponentCard title="Detail Invoice">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="md:col-span-3">
              <Select label="Pelanggan" options={opsiPelanggan} value={pelangganId} onChange={(v) => setPelangganId(v as string)} searchable placeholder="Pilih pelanggan..." required />
            </div>
            <DatePicker mode="single" label="Tanggal Terbit" value={new Date(2026, 9, 27)} />
            <DatePicker mode="single" label="Jatuh Tempo" value={new Date(2026, 10, 10)} />
            <Select label="Termin" options={[{ value: "0", label: "Tunai" }, { value: "14", label: "14 hari" }, { value: "30", label: "30 hari" }]} defaultValue="14" />
          </div>
        </ComponentCard>

        <ComponentCard title="Item" desc="Harga mengikuti katalog produk">
          <div className="space-y-4">
            {baris.map((r, i) => (
              <div key={r.key} className="grid grid-cols-12 items-end gap-3 rounded-xl border border-(--border-light) p-3">
                <div className="col-span-12 md:col-span-5">
                  <Select label={i === 0 ? "Produk" : undefined} options={opsiProduk} value={r.produkId} onChange={(v) => ubah(r.key, { produkId: v as string })} searchable placeholder="Pilih produk..." />
                </div>
                <div className="col-span-4 md:col-span-2">
                  <NumberInput label={i === 0 ? "Qty" : undefined} value={r.qty} onChange={(qty) => ubah(r.key, { qty })} min={1} />
                </div>
                <div className="col-span-4 md:col-span-2">
                  <NumberInput label={i === 0 ? "Diskon" : undefined} value={r.diskon} onChange={(diskon) => ubah(r.key, { diskon })} min={0} max={100} suffix="%" />
                </div>
                <div className="col-span-3 pb-3 text-right text-sm font-semibold tabular-nums md:col-span-2">{formatRupiah(subtotalBaris(r))}</div>
                <div className="col-span-1 flex justify-end pb-2">
                  <button
                    type="button"
                    disabled={baris.length === 1}
                    onClick={() => setBaris((b) => b.filter((x) => x.key !== r.key))}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-30 dark:hover:bg-red-500/10"
                    aria-label="Hapus baris"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            <Button
              variant="dashed"
              fullWidth
              startIcon={<Plus className="h-4 w-4" />}
              onClick={() => setBaris((b) => [...b, { key: Math.max(...b.map((x) => x.key)) + 1, produkId: "", qty: 1, diskon: 0 }])}
            >
              Tambah Item
            </Button>
          </div>
        </ComponentCard>

        <ComponentCard title="Catatan">
          <Textarea placeholder="Catatan untuk pelanggan (opsional)..." rows={3} />
        </ComponentCard>
      </div>

      <div className="space-y-6">
        <ComponentCard title="Ringkasan">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-(--text-caption)">Subtotal</dt><dd className="tabular-nums">{formatRupiah(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-(--text-caption)">PPN {PPN * 100}%</dt><dd className="tabular-nums">{formatRupiah(pajak)}</dd></div>
            <div className="flex justify-between border-t border-(--border-default) pt-3 text-lg font-bold text-(--text-heading)">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatRupiah(subtotal + pajak)}</dd>
            </div>
          </dl>
        </ComponentCard>
        <div className="flex flex-col gap-3">
          <Button fullWidth onClick={() => simpan(false)}>Terbitkan & Kirim</Button>
          <Button variant="outline" fullWidth onClick={() => simpan(true)}>Simpan Draft</Button>
        </div>
      </div>
    </div>
  );
}
