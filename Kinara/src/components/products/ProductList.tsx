"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import RowActions from "@/components/common/RowActions";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import ExportActionsButton from "@/components/ui/button/ExportActionsButton";
import Select from "@/components/ui/select/Select";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { useToast } from "@/components/ui/toast/ToastContext";
import { kategoriProduk, produk, statusStok, type Produk } from "@/data/products";
import { formatRupiah } from "@/lib/format";
import { warnaStatusStok } from "@/lib/status";

const opsiKategori = [{ value: "semua", label: "Semua kategori" }, ...kategoriProduk.map((k) => ({ value: k, label: k }))];

export default function ProductList() {
  const toast = useToast();
  const [kategori, setKategori] = useState("semua");

  const data = useMemo(() => (kategori === "semua" ? produk : produk.filter((p) => p.kategori === kategori)), [kategori]);

  const columns: Column<Produk>[] = [
    {
      key: "nama",
      header: "Produk",
      sortable: true,
      sortValue: (r) => r.nama,
      accessor: (r) => (
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-(--color-primary-light) font-bold text-(--color-primary)">
            {r.nama.charAt(0)}
          </span>
          <div className="min-w-0">
            <p className="truncate font-medium text-(--text-heading)">{r.nama}</p>
            <p className="text-xs text-(--text-caption)">{r.sku}</p>
          </div>
        </div>
      ),
    },
    { key: "kategori", header: "Kategori", sortable: true, sortValue: (r) => r.kategori, accessor: (r) => r.kategori },
    { key: "harga", header: "Harga", align: "right", sortable: true, sortValue: (r) => r.harga, accessor: (r) => <span className="tabular-nums">{formatRupiah(r.harga)}</span> },
    {
      key: "margin",
      header: "Margin",
      align: "right",
      sortable: true,
      sortValue: (r) => (r.harga - r.hpp) / r.harga,
      accessor: (r) => <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{Math.round(((r.harga - r.hpp) / r.harga) * 100)}%</span>,
    },
    {
      key: "stok",
      header: "Stok",
      align: "right",
      sortable: true,
      sortValue: (r) => r.stok,
      accessor: (r) => (
        <div className="flex items-center justify-end gap-2">
          <span className="tabular-nums">{r.stok} {r.satuan}</span>
          <Badge size="sm" color={warnaStatusStok[statusStok(r)]}>{statusStok(r)}</Badge>
        </div>
      ),
    },
    {
      key: "aktif",
      header: "Status",
      sortable: true,
      sortValue: (r) => Number(r.aktif),
      accessor: (r) => <Badge size="sm" variant="light" color={r.aktif ? "success" : "neutral"}>{r.aktif ? "Aktif" : "Nonaktif"}</Badge>,
    },
    {
      key: "aksi",
      header: "Aksi",
      align: "right",
      accessor: (r) => (
        <RowActions onEdit={() => toast.info(r.nama, "Edit produk")} onDelete={() => toast.success(`${r.nama} dihapus (contoh)`)} />
      ),
    },
  ];

  return (
    <ComponentCard
      title="Daftar Produk"
      desc={`${produk.length} produk di ${kategoriProduk.length} kategori`}
      headerActions={
        <>
          <ExportActionsButton
            variant="outline"
            actions={[
              { id: "excel", label: "Export Excel", filename: "produk.xlsx", kind: "excel" },
              { id: "pdf", label: "Export PDF", filename: "produk.pdf", kind: "pdf" },
            ]}
            onExport={(a) => toast.success(`${a.filename} sedang disiapkan.`, "Export diproses")}
          />
          <Link href="/products/add">
            <Button startIcon={<Plus className="h-4 w-4" />}>Tambah Produk</Button>
          </Link>
        </>
      }
    >
      <DataTable
        rowKey={(r) => r.id}
        data={data}
        columns={columns}
        searchable
        searchPlaceholder="Cari nama atau SKU..."
        getSearchText={(r) => `${r.nama} ${r.sku} ${r.kategori}`}
        toolbarLeft={
          <div className="w-full sm:w-56">
            <Select options={opsiKategori} value={kategori} onChange={(v) => setKategori(v as string)} size="sm" />
          </div>
        }
        showRowNumber
        paginated
        defaultPageSize={10}
        pageSizeOptions={[10, 25, 50]}
        striped
      />
    </ComponentCard>
  );
}
