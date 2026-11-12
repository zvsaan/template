"use client";

import { Plus } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import RowActions from "@/components/common/RowActions";
import Avatar from "@/components/ui/avatar/Avatar";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { useToast } from "@/components/ui/toast/ToastContext";
import { pelanggan, type Pelanggan } from "@/data/customers";
import { pesananLengkap } from "@/data/orders";
import { formatRupiah, formatTanggal } from "@/lib/format";

const warnaSegmen = { Retail: "info", Grosir: "warning", Korporat: "primary" } as const;

/** Total belanja & jumlah pesanan dihitung dari data pesanan, bukan disimpan. */
const barisPelanggan = pelanggan.map((p) => {
  const milik = pesananLengkap.filter((o) => o.pelangganId === p.id && o.status !== "Dibatalkan");
  return { ...p, jumlahPesanan: milik.length, totalBelanja: milik.reduce((t, o) => t + o.total, 0) };
});

type Baris = Pelanggan & { jumlahPesanan: number; totalBelanja: number };

export default function CustomerList() {
  const toast = useToast();

  const columns: Column<Baris>[] = [
    {
      key: "nama",
      header: "Pelanggan",
      sortable: true,
      sortValue: (r) => r.nama,
      accessor: (r) => (
        <div className="flex items-center gap-3">
          <Avatar src={r.avatar} name={r.nama} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-medium text-(--text-heading)">{r.nama}</p>
            <p className="truncate text-xs text-(--text-caption)">{r.perusahaan ?? r.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "kontak",
      header: "Kontak",
      accessor: (r) => (
        <div className="text-xs">
          <p className="text-(--text-body)">{r.email}</p>
          <p className="text-(--text-caption)">{r.telepon}</p>
        </div>
      ),
    },
    { key: "kota", header: "Kota", sortable: true, sortValue: (r) => r.kota, accessor: (r) => r.kota },
    { key: "segmen", header: "Segmen", sortable: true, sortValue: (r) => r.segmen, accessor: (r) => <Badge size="sm" variant="light" color={warnaSegmen[r.segmen]}>{r.segmen}</Badge> },
    { key: "pesanan", header: "Pesanan", align: "right", sortable: true, sortValue: (r) => r.jumlahPesanan, accessor: (r) => <span className="tabular-nums">{r.jumlahPesanan}</span> },
    { key: "belanja", header: "Total Belanja", align: "right", sortable: true, sortValue: (r) => r.totalBelanja, accessor: (r) => <span className="font-medium tabular-nums">{formatRupiah(r.totalBelanja)}</span> },
    { key: "bergabung", header: "Bergabung", sortable: true, sortValue: (r) => r.bergabung, accessor: (r) => formatTanggal(r.bergabung) },
    {
      key: "aksi",
      header: "Aksi",
      align: "right",
      accessor: (r) => <RowActions onView={() => toast.info(r.nama, "Detail pelanggan")} onEdit={() => toast.info(r.nama, "Edit pelanggan")} />,
    },
  ];

  return (
    <ComponentCard
      title="Daftar Pelanggan"
      desc="Total belanja dihitung dari pesanan yang tidak dibatalkan"
      headerActions={<Button startIcon={<Plus className="h-4 w-4" />} onClick={() => toast.info("Buka form pelanggan baru")}>Tambah Pelanggan</Button>}
    >
      <DataTable
        rowKey={(r) => r.id}
        data={barisPelanggan}
        columns={columns}
        searchable
        searchPlaceholder="Cari nama, perusahaan, email, kota..."
        getSearchText={(r) => `${r.nama} ${r.perusahaan ?? ""} ${r.email} ${r.kota} ${r.segmen}`}
        showRowNumber
        paginated
        defaultPageSize={10}
        striped
        defaultSort={{ key: "belanja", direction: "desc" }}
      />
    </ComponentCard>
  );
}
