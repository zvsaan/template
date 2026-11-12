"use client";

import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Clock, FileText, Plus } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import MetricCard from "@/components/common/MetricCard";
import RowActions from "@/components/common/RowActions";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { useToast } from "@/components/ui/toast/ToastContext";
import { pesananLengkap, type PesananLengkap } from "@/data/orders";
import { formatRupiah, formatTanggal } from "@/lib/format";
import { warnaStatusInvoice } from "@/lib/status";

/** Invoice pesanan yang dibatalkan tidak ditampilkan. */
const invoice = pesananLengkap.filter((o) => o.status !== "Dibatalkan");

const jumlahStatus = (s: string) => invoice.filter((i) => i.invoice.status === s);
const totalDari = (list: PesananLengkap[]) => list.reduce((t, i) => t + i.total, 0);

export default function InvoiceList() {
  const router = useRouter();
  const toast = useToast();

  const lunas = jumlahStatus("Lunas");
  const belum = jumlahStatus("Belum Dibayar");
  const tempo = jumlahStatus("Jatuh Tempo");

  const columns: Column<PesananLengkap>[] = [
    {
      key: "nomor",
      header: "Invoice",
      sortable: true,
      sortValue: (r) => r.invoice.nomor,
      accessor: (r) => (
        <div>
          <p className="font-medium text-(--text-heading)">{r.invoice.nomor}</p>
          <p className="text-xs text-(--text-caption)">{r.id}</p>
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
          <p className="truncate">{r.pelanggan.nama}</p>
          <p className="truncate text-xs text-(--text-caption)">{r.pelanggan.perusahaan ?? r.pelanggan.email}</p>
        </div>
      ),
    },
    { key: "terbit", header: "Terbit", sortable: true, sortValue: (r) => r.tanggal, accessor: (r) => formatTanggal(r.tanggal) },
    { key: "tempo", header: "Jatuh Tempo", sortable: true, sortValue: (r) => r.invoice.jatuhTempo, accessor: (r) => formatTanggal(r.invoice.jatuhTempo) },
    { key: "total", header: "Total", align: "right", sortable: true, sortValue: (r) => r.total, accessor: (r) => <span className="font-medium tabular-nums">{formatRupiah(r.total)}</span> },
    { key: "status", header: "Status", sortable: true, sortValue: (r) => r.invoice.status, accessor: (r) => <Badge size="sm" variant="light" color={warnaStatusInvoice[r.invoice.status]}>{r.invoice.status}</Badge> },
    {
      key: "aksi",
      header: "Aksi",
      align: "right",
      accessor: (r) => (
        <RowActions
          onView={() => router.push(`/invoices/${r.invoice.nomor}`)}
          onShare={() => toast.success(`Tautan ${r.invoice.nomor} disalin`)}
          shareLabel="Bagikan invoice"
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total Invoice" value={formatRupiah(totalDari(invoice))} caption={`${invoice.length} invoice`} icon={<FileText className="h-5 w-5" />} tone="primary" />
        <MetricCard label="Lunas" value={formatRupiah(totalDari(lunas))} caption={`${lunas.length} invoice`} icon={<CheckCircle2 className="h-5 w-5" />} tone="success" valueTone="success" />
        <MetricCard label="Belum Dibayar" value={formatRupiah(totalDari(belum))} caption={`${belum.length} invoice`} icon={<Clock className="h-5 w-5" />} tone="warning" valueTone="warning" />
        <MetricCard label="Jatuh Tempo" value={formatRupiah(totalDari(tempo))} caption={`${tempo.length} invoice perlu ditagih`} icon={<AlertCircle className="h-5 w-5" />} tone="error" valueTone="error" />
      </div>

      <ComponentCard
        title="Daftar Invoice"
        headerActions={<Button startIcon={<Plus className="h-4 w-4" />} onClick={() => router.push("/invoices/create")}>Buat Invoice</Button>}
      >
        <DataTable
          rowKey={(r) => r.invoice.nomor}
          data={invoice}
          columns={columns}
          onRowClick={(r) => router.push(`/invoices/${r.invoice.nomor}`)}
          searchable
          searchPlaceholder="Cari nomor invoice atau pelanggan..."
          getSearchText={(r) => `${r.invoice.nomor} ${r.id} ${r.pelanggan.nama} ${r.pelanggan.perusahaan ?? ""} ${r.invoice.status}`}
          showRowNumber
          paginated
          defaultPageSize={10}
          striped
        />
      </ComponentCard>
    </div>
  );
}
