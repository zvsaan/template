"use client";

import { Plus } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import RowActions from "@/components/common/RowActions";
import Avatar from "@/components/ui/avatar/Avatar";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { useToast } from "@/components/ui/toast/ToastContext";
import { pengguna, type Pengguna, type StatusPengguna } from "@/data/users";
import { formatRupiah } from "@/lib/format";

const warnaStatus: Record<StatusPengguna, "success" | "warning" | "error"> = {
  Aktif: "success",
  Pending: "warning",
  Nonaktif: "error",
};

export default function DataTableExample() {
  const toast = useToast();

  const columns: Column<Pengguna>[] = [
    {
      key: "nama",
      header: "Pengguna",
      sortable: true,
      sortValue: (r) => r.nama,
      accessor: (r) => (
        <div className="flex items-center gap-3">
          <Avatar src={r.avatar} name={r.nama} size="sm" />
          <div>
            <p className="font-medium text-(--text-heading)">{r.nama}</p>
            <p className="text-xs text-(--text-caption)">{r.email}</p>
          </div>
        </div>
      ),
    },
    { key: "peran", header: "Peran", sortable: true, sortValue: (r) => r.peran, accessor: (r) => r.peran },
    { key: "proyek", header: "Proyek", sortable: true, sortValue: (r) => r.proyek, accessor: (r) => r.proyek },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => r.status,
      accessor: (r) => <Badge size="sm" color={warnaStatus[r.status]}>{r.status}</Badge>,
    },
    {
      key: "anggaran",
      header: "Anggaran",
      sortable: true,
      align: "right",
      sortValue: (r) => r.anggaran,
      accessor: (r) => <span className="tabular-nums">{formatRupiah(r.anggaran)}</span>,
    },
    {
      key: "aksi",
      header: "Aksi",
      align: "right",
      accessor: (r) => (
        <RowActions
          onView={() => toast.info(r.nama, "Lihat detail")}
          onEdit={() => toast.info(r.nama, "Edit")}
          onDelete={() => toast.success(`${r.nama} dihapus`)}
        />
      ),
    },
  ];

  return (
    <ComponentCard
      title="Daftar Pengguna"
      desc="Pencarian, sortir kolom, nomor baris, dan pagination di sisi klien"
      headerActions={<Button size="sm" startIcon={<Plus className="h-4 w-4" />}>Tambah</Button>}
    >
      <DataTable
        rowKey={(r) => r.id}
        data={pengguna}
        columns={columns}
        searchable
        searchPlaceholder="Cari nama, email, peran..."
        getSearchText={(r) => `${r.nama} ${r.email} ${r.peran} ${r.proyek} ${r.status}`}
        showRowNumber
        paginated
        defaultPageSize={10}
        pageSizeOptions={[5, 10, 25]}
        striped
      />
    </ComponentCard>
  );
}
