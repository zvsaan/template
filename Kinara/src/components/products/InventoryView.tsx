"use client";

import { useState } from "react";
import { AlertTriangle, Boxes, PackageX, Wallet } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import MetricCard from "@/components/common/MetricCard";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import NumberInput from "@/components/ui/input/NumberInput";
import { ModalDialog } from "@/components/ui/modal";
import { Progress } from "@/components/ui/progress/Progress";
import Tabs from "@/components/ui/tabs/Tabs";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { useToast } from "@/components/ui/toast/ToastContext";
import { produk, statusStok, type Produk } from "@/data/products";
import { formatAngka, formatRupiah } from "@/lib/format";
import { warnaStatusStok } from "@/lib/status";

export default function InventoryView() {
  const toast = useToast();
  const [filter, setFilter] = useState("semua");
  const [restock, setRestock] = useState<Produk | null>(null);
  const [qty, setQty] = useState(0);

  const menipis = produk.filter((p) => statusStok(p) === "Menipis");
  const habis = produk.filter((p) => statusStok(p) === "Habis");
  const nilaiStok = produk.reduce((t, p) => t + p.hpp * p.stok, 0);

  const data = filter === "menipis" ? menipis : filter === "habis" ? habis : produk;

  const columns: Column<Produk>[] = [
    {
      key: "nama",
      header: "Produk",
      sortable: true,
      sortValue: (r) => r.nama,
      accessor: (r) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-(--text-heading)">{r.nama}</p>
          <p className="text-xs text-(--text-caption)">{r.sku} · {r.kategori}</p>
        </div>
      ),
    },
    {
      key: "level",
      header: "Level Stok",
      sortable: true,
      sortValue: (r) => r.stok / r.stokMinimum,
      accessor: (r) => {
        const persen = Math.min(100, Math.round((r.stok / (r.stokMinimum * 3)) * 100));
        const s = statusStok(r);
        return (
          <div className="flex min-w-40 items-center gap-2">
            <Progress value={persen} size="sm" color={s === "Aman" ? "emerald" : s === "Menipis" ? "warning" : "error"} className="flex-1" />
            <span className="w-20 shrink-0 text-xs tabular-nums text-(--text-caption)">{r.stok} / min {r.stokMinimum}</span>
          </div>
        );
      },
    },
    { key: "status", header: "Status", sortable: true, sortValue: (r) => statusStok(r), accessor: (r) => <Badge size="sm" color={warnaStatusStok[statusStok(r)]}>{statusStok(r)}</Badge> },
    { key: "nilai", header: "Nilai Stok", align: "right", sortable: true, sortValue: (r) => r.hpp * r.stok, accessor: (r) => <span className="tabular-nums">{formatRupiah(r.hpp * r.stok)}</span> },
    {
      key: "aksi",
      header: "",
      align: "right",
      accessor: (r) => (
        <Button
          variant={statusStok(r) === "Aman" ? "ghost" : "soft"}
          size="sm"
          onClick={() => {
            setRestock(r);
            setQty(Math.max(r.stokMinimum * 3 - r.stok, 1));
          }}
        >
          Restock
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total SKU" value={formatAngka(produk.length)} caption="Produk terdaftar" icon={<Boxes className="h-5 w-5" />} tone="primary" />
        <MetricCard label="Nilai Persediaan" value={formatRupiah(nilaiStok)} caption="Dihitung dari harga pokok" icon={<Wallet className="h-5 w-5" />} tone="success" />
        <MetricCard label="Stok Menipis" value={formatAngka(menipis.length)} caption="Di bawah stok minimum" icon={<AlertTriangle className="h-5 w-5" />} tone="warning" valueTone="warning" />
        <MetricCard label="Stok Habis" value={formatAngka(habis.length)} caption="Tidak bisa dijual" icon={<PackageX className="h-5 w-5" />} tone="error" valueTone="error" />
      </div>

      <ComponentCard title="Persediaan" desc="Level stok terhadap stok minimum tiap produk">
        <Tabs
          items={[
            { value: "semua", label: "Semua", badge: produk.length },
            { value: "menipis", label: "Menipis", badge: menipis.length },
            { value: "habis", label: "Habis", badge: habis.length },
          ]}
          value={filter}
          onChange={setFilter}
        />
        <DataTable
          rowKey={(r) => r.id}
          data={data}
          columns={columns}
          searchable
          searchPlaceholder="Cari produk..."
          getSearchText={(r) => `${r.nama} ${r.sku} ${r.kategori}`}
          showRowNumber
          striped
          defaultSort={{ key: "level", direction: "asc" }}
        />
      </ComponentCard>

      <ModalDialog
        isOpen={restock !== null}
        onClose={() => setRestock(null)}
        title="Restock Produk"
        description={restock ? `${restock.nama} — stok saat ini ${restock.stok} ${restock.satuan}` : undefined}
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={() => setRestock(null)}>Batal</Button>
            <Button
              size="sm"
              onClick={() => {
                toast.success(`PO ${qty} ${restock?.satuan} ${restock?.nama} dibuat`, "Purchase order");
                setRestock(null);
              }}
            >
              Buat PO
            </Button>
          </div>
        }
      >
        {restock && (
          <div className="space-y-4">
            <NumberInput label="Jumlah dipesan" value={qty} onChange={setQty} min={1} suffix={restock.satuan} />
            <div className="flex justify-between rounded-xl bg-(--surface-muted) p-4 text-sm">
              <span className="text-(--text-caption)">Estimasi biaya</span>
              <span className="font-semibold tabular-nums">{formatRupiah(qty * restock.hpp)}</span>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
