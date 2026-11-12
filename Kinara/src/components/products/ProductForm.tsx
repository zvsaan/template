"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import Dropzone from "@/components/ui/dropzone/Dropzone";
import CurrencyInput from "@/components/ui/input/CurrencyInput";
import NumberInput from "@/components/ui/input/NumberInput";
import TextInput from "@/components/ui/input/TextInput";
import Textarea from "@/components/ui/input/Textarea";
import Select from "@/components/ui/select/Select";
import Switch from "@/components/ui/switch/Switch";
import { useToast } from "@/components/ui/toast/ToastContext";
import { kategoriProduk } from "@/data/products";
import { formatRupiah } from "@/lib/format";

const satuan = ["unit", "pcs", "set", "pasang", "botol", "pak", "kotak"];

/** Form tambah produk (tampilan). Hubungkan `simpan` ke API milikmu. */
export default function ProductForm() {
  const router = useRouter();
  const toast = useToast();
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState(0);
  const [hpp, setHpp] = useState(0);
  const [stok, setStok] = useState(0);

  const margin = harga > 0 ? Math.round(((harga - hpp) / harga) * 100) : 0;

  const simpan = () => {
    if (!nama.trim()) {
      toast.error("Nama produk wajib diisi.");
      return;
    }
    toast.success(`${nama} berhasil ditambahkan`, "Produk tersimpan");
    router.push("/products");
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <div className="space-y-6 xl:col-span-2">
        <ComponentCard title="Informasi Produk">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <TextInput label="Nama Produk" value={nama} onChange={setNama} placeholder="mis. Laptop ProBook 14 inci" required />
            </div>
            <TextInput label="SKU" placeholder="ELK-005" labelInfo="Kode unik produk, dipakai di POS dan stok." />
            <Select label="Kategori" options={kategoriProduk.map((k) => ({ value: k, label: k }))} searchable addable placeholder="Pilih kategori..." />
            <div className="md:col-span-2">
              <Textarea label="Deskripsi" placeholder="Deskripsi singkat produk..." rows={4} maxLength={500} showCount />
            </div>
          </div>
        </ComponentCard>

        <ComponentCard title="Harga & Stok">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <CurrencyInput label="Harga Jual" value={harga} onChange={setHarga} required />
            <CurrencyInput label="Harga Pokok (HPP)" value={hpp} onChange={setHpp} labelInfo="Dipakai untuk menghitung margin." />
            <NumberInput label="Stok Awal" value={stok} onChange={setStok} min={0} />
            <NumberInput label="Stok Minimum" defaultValue={5} min={0} hint="Notifikasi muncul saat stok di bawah angka ini." />
            <Select label="Satuan" options={satuan.map((s) => ({ value: s, label: s }))} defaultValue="pcs" />
          </div>
        </ComponentCard>

        <ComponentCard title="Foto Produk">
          <Dropzone
            title="Tarik foto produk ke sini"
            description="PNG/JPG, maks 2MB, hingga 5 foto"
            validation={{ accept: ["image/png", "image/jpeg"], maxSizeMB: 2, maxFiles: 5 }}
            onReject={(file, reason) => toast.error(`${file.name}: ${reason}`)}
          />
        </ComponentCard>
      </div>

      <div className="space-y-6">
        <ComponentCard title="Status">
          <Switch label="Aktif dijual" defaultChecked />
          <Switch label="Tampilkan di POS" defaultChecked />
          <Switch label="Tampilkan di toko online" />
        </ComponentCard>

        <ComponentCard title="Ringkasan">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-(--text-caption)">Harga jual</dt><dd className="font-medium tabular-nums">{formatRupiah(harga)}</dd></div>
            <div className="flex justify-between"><dt className="text-(--text-caption)">Laba per unit</dt><dd className="font-medium tabular-nums">{formatRupiah(harga - hpp)}</dd></div>
            <div className="flex justify-between"><dt className="text-(--text-caption)">Margin</dt><dd className={`font-semibold tabular-nums ${margin < 0 ? "text-red-500" : "text-emerald-600"}`}>{margin}%</dd></div>
            <div className="flex justify-between border-t border-(--border-light) pt-3"><dt className="text-(--text-caption)">Nilai stok awal</dt><dd className="font-semibold tabular-nums">{formatRupiah(hpp * stok)}</dd></div>
          </dl>
        </ComponentCard>

        <div className="flex gap-3">
          <Button variant="outline" fullWidth onClick={() => router.push("/products")}>Batal</Button>
          <Button fullWidth onClick={simpan}>Simpan Produk</Button>
        </div>
      </div>
    </div>
  );
}
