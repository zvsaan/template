"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import RowActions from "@/components/common/RowActions";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import Tabs from "@/components/ui/tabs/Tabs";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { pesananLengkap, type PesananLengkap, type StatusPesanan } from "@/data/orders";
import { formatRupiah, formatTanggal } from "@/lib/format";
import { warnaStatusPesanan } from "@/lib/status";

const daftarStatus: StatusPesanan[] = ["Baru", "Diproses", "Dikirim", "Selesai", "Dibatalkan"];

export default function OrderList() {
  const router = useRouter();
  const [tab, setTab] = useState("semua");

  const data = tab === "semua" ? pesananLengkap : pesananLengkap.filter((o) => o.status === tab);

  const columns: Column<PesananLengkap>[] = [
    {
      key: "id",
      header: "Pesanan",
      sortable: true,
      sortValue: (r) => r.id,
      accessor: (r) => (
        <div>
          <p className="font-medium text-(--text-heading)">{r.id}</p>
          <p className="text-xs text-(--text-caption)">{r.kanal}</p>
        </div>
      ),
    },
    {
      key: "pelanggan",
      header: "Pelanggan",
      sortable: true,
      sortValue: (r) => r.pelanggan.nama,
      accessor: (r) => (
        <div className="min-w-0">
          <p className="truncate text-(--text-heading)">{r.pelanggan.nama}</p>
          <p className="truncate text-xs text-(--text-caption)">{r.pelanggan.perusahaan ?? r.pelanggan.kota}</p>
        </div>
      ),
    },
    {
      key: "produk",
      header: "Produk",
      accessor: (r) => (
        <div className="min-w-0">
          <p className="truncate">{r.produkUtama}</p>
          <p className="text-xs text-(--text-caption)">{r.items.length > 1 ? `+${r.items.length - 1} produk lain · ` : ""}{r.jumlahItem} item</p>
        </div>
      ),
    },
    { key: "tanggal", header: "Tanggal", sortable: true, sortValue: (r) => r.tanggal, accessor: (r) => formatTanggal(r.tanggal) },
    { key: "total", header: "Total", align: "right", sortable: true, sortValue: (r) => r.total, accessor: (r) => <span className="font-medium tabular-nums">{formatRupiah(r.total)}</span> },
    { key: "status", header: "Status", sortable: true, sortValue: (r) => r.status, accessor: (r) => <Badge size="sm" variant="light" color={warnaStatusPesanan[r.status]}>{r.status}</Badge> },
    {
      key: "aksi",
      header: "Aksi",
      align: "right",
      accessor: (r) => <RowActions onView={() => router.push(`/invoices/${r.invoice.nomor}`)} viewLabel="Lihat invoice" />,
    },
  ];

  return (
    <ComponentCard
      title="Daftar Pesanan"
      desc="Pesanan dari toko online, POS, dan tim sales"
      headerActions={<Button startIcon={<Plus className="h-4 w-4" />} onClick={() => router.push("/invoices/create")}>Buat Pesanan</Button>}
    >
      <Tabs
        items={[
          { value: "semua", label: "Semua", badge: pesananLengkap.length },
          ...daftarStatus.map((s) => ({ value: s, label: s, badge: pesananLengkap.filter((o) => o.status === s).length })),
        ]}
        value={tab}
        onChange={setTab}
      />
      <DataTable
        rowKey={(r) => r.id}
        data={data}
        columns={columns}
        onRowClick={(r) => router.push(`/invoices/${r.invoice.nomor}`)}
        searchable
        searchPlaceholder="Cari nomor pesanan, pelanggan, produk..."
        getSearchText={(r) => `${r.id} ${r.pelanggan.nama} ${r.pelanggan.perusahaan ?? ""} ${r.produkUtama} ${r.kanal}`}
        showRowNumber
        paginated
        defaultPageSize={10}
        striped
      />
    </ComponentCard>
  );
}
