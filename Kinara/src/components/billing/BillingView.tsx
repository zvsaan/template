"use client";

import { Check, CreditCard, Pencil, X } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import RowActions from "@/components/common/RowActions";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import { Progress } from "@/components/ui/progress/Progress";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { useToast } from "@/components/ui/toast/ToastContext";
import { siteConfig } from "@/config/site";
import { pesanan } from "@/data/orders";
import { formatAngka, formatRupiah, formatTanggal } from "@/lib/format";

const paket = { nama: "Bisnis", harga: 499_000, batasTransaksi: 5_000, perpanjang: "2026-11-22" };

const fitur = [
  { label: "5.000 transaksi per bulan", ada: true },
  { label: "POS multi-kasir (5 perangkat)", ada: true },
  { label: "Invoice & laporan penjualan", ada: true },
  { label: "Manajemen stok multi-gudang", ada: true },
  { label: "Integrasi marketplace", ada: false },
  { label: "API & webhook", ada: false },
];

type Tagihan = { id: string; periode: string; tanggal: string; jumlah: number; status: "Lunas" | "Menunggu" };

const tagihan: Tagihan[] = [
  { id: "BIL-2610", periode: "Oktober 2026", tanggal: "2026-10-22", jumlah: paket.harga, status: "Lunas" },
  { id: "BIL-2609", periode: "September 2026", tanggal: "2026-09-22", jumlah: paket.harga, status: "Lunas" },
  { id: "BIL-2608", periode: "Agustus 2026", tanggal: "2026-08-22", jumlah: paket.harga, status: "Lunas" },
  { id: "BIL-2607", periode: "Juli 2026", tanggal: "2026-07-22", jumlah: 299_000, status: "Lunas" },
];

export default function BillingView() {
  const toast = useToast();
  // Pemakaian demo: diskalakan dari jumlah pesanan contoh agar terasa realistis.
  const terpakai = pesanan.length * 268;
  const persen = Math.round((terpakai / paket.batasTransaksi) * 100);

  const info = [
    { label: "Nama", value: siteConfig.user.name },
    { label: "Perusahaan", value: siteConfig.name },
    { label: "Alamat", value: "Jl. Sudirman No. 21" },
    { label: "Kota", value: "Jakarta Selatan, 12190" },
    { label: "Negara", value: "Indonesia" },
    { label: "NPWP", value: "12.345.678.9-012.000" },
  ];

  const columns: Column<Tagihan>[] = [
    { key: "id", header: "No. Tagihan", accessor: (r) => <span className="font-medium text-(--text-heading)">{r.id}</span> },
    { key: "periode", header: "Periode", accessor: (r) => r.periode },
    { key: "tanggal", header: "Tanggal", accessor: (r) => formatTanggal(r.tanggal) },
    { key: "jumlah", header: "Jumlah", align: "right", accessor: (r) => <span className="tabular-nums">{formatRupiah(r.jumlah)}</span> },
    { key: "status", header: "Status", accessor: (r) => <Badge size="sm" variant="light" color={r.status === "Lunas" ? "success" : "warning"}>{r.status}</Badge> },
    { key: "aksi", header: "", align: "right", accessor: (r) => <RowActions onView={() => toast.success(`${r.id}.pdf sedang disiapkan`)} viewLabel="Unduh" /> },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <ComponentCard title="Detail Paket" className="xl:col-span-2">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-(--border-default)">
              <dl className="divide-y divide-(--border-light)">
                <div className="p-4"><dt className="text-sm text-(--text-caption)">Paket saat ini</dt><dd className="mt-1 font-semibold text-(--text-heading)">{paket.nama}</dd></div>
                <div className="p-4"><dt className="text-sm text-(--text-caption)">Batas bulanan</dt><dd className="mt-1 font-semibold text-(--text-heading)">{formatAngka(paket.batasTransaksi)} transaksi</dd></div>
                <div className="p-4"><dt className="text-sm text-(--text-caption)">Biaya</dt><dd className="mt-1 font-semibold text-(--text-heading)">{formatRupiah(paket.harga)}<span className="text-sm font-normal text-(--text-caption)">/bulan</span></dd></div>
                <div className="p-4"><dt className="text-sm text-(--text-caption)">Perpanjangan</dt><dd className="mt-1 font-semibold text-(--text-heading)">{formatTanggal(paket.perpanjang)}</dd></div>
              </dl>
              <div className="border-t border-(--border-light) p-4">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-(--text-heading)">Transaksi</span>
                  <span className="tabular-nums text-(--text-caption)">{formatAngka(terpakai)} dari {formatAngka(paket.batasTransaksi)}</span>
                </div>
                <Progress value={persen} color={persen > 85 ? "warning" : "primary"} />
              </div>
            </div>
            <div className="flex flex-col">
              <h4 className="mb-4 font-semibold text-(--text-heading)">Fitur Paket</h4>
              <ul className="flex-1 space-y-3">
                {fitur.map((f) => (
                  <li key={f.label} className={`flex items-center gap-3 text-sm ${f.ada ? "text-(--text-body)" : "text-(--text-muted) line-through"}`}>
                    {f.ada ? <Check className="h-4 w-4 text-emerald-500" /> : <X className="h-4 w-4" />}
                    {f.label}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3">
                <Button variant="outline" fullWidth onClick={() => toast.warning("Ini hanya contoh — langganan tidak dibatalkan")}>Batalkan</Button>
                <Button fullWidth sheen onClick={() => toast.info("Arahkan ke halaman upgrade")}>Upgrade ke Pro</Button>
              </div>
            </div>
          </div>
        </ComponentCard>

        <ComponentCard title="Info Penagihan">
          <dl className="divide-y divide-(--border-light)">
            {info.map((i) => (
              <div key={i.label} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="text-(--text-caption)">{i.label}</dt>
                <dd className="text-right font-medium text-(--text-heading)">{i.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center gap-3 rounded-xl border border-(--border-default) p-4">
            <span className="flex h-10 w-14 items-center justify-center rounded-lg bg-(--surface-muted)">
              <CreditCard className="h-5 w-5 text-(--color-primary)" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-(--text-heading)">Visa •••• 4242</p>
              <p className="text-xs text-(--text-caption)">Berlaku hingga 08/28</p>
            </div>
          </div>
          <Button variant="outline" fullWidth startIcon={<Pencil className="h-4 w-4" />} onClick={() => toast.info("Buka form alamat penagihan")}>
            Ubah Info Penagihan
          </Button>
        </ComponentCard>
      </div>

      <ComponentCard title="Riwayat Tagihan">
        <DataTable rowKey={(r) => r.id} data={tagihan} columns={columns} striped />
      </ComponentCard>
    </div>
  );
}
