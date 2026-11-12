"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Landmark } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import MetricCard from "@/components/common/MetricCard";
import Badge from "@/components/ui/badge/Badge";
import Tabs from "@/components/ui/tabs/Tabs";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { transaksi, type Transaksi } from "@/data/transactions";
import { formatRupiah, formatTanggal } from "@/lib/format";

export default function TransactionList() {
  const [tab, setTab] = useState("semua");

  const masuk = transaksi.filter((t) => t.tipe === "Masuk").reduce((s, t) => s + t.jumlah, 0);
  const keluar = transaksi.filter((t) => t.tipe === "Keluar").reduce((s, t) => s + t.jumlah, 0);
  const data = tab === "semua" ? transaksi : transaksi.filter((t) => t.tipe === tab);

  const columns: Column<Transaksi>[] = [
    {
      key: "keterangan",
      header: "Transaksi",
      sortable: true,
      sortValue: (r) => r.keterangan,
      accessor: (r) => (
        <div className="flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
              r.tipe === "Masuk" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15" : "bg-red-50 text-red-600 dark:bg-red-500/15"
            }`}
          >
            {r.tipe === "Masuk" ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
          </span>
          <div className="min-w-0">
            <p className="truncate font-medium text-(--text-heading)">{r.keterangan}</p>
            <p className="text-xs text-(--text-caption)">{r.id} · {r.referensi}</p>
          </div>
        </div>
      ),
    },
    { key: "tanggal", header: "Tanggal", sortable: true, sortValue: (r) => r.tanggal, accessor: (r) => formatTanggal(r.tanggal) },
    { key: "metode", header: "Metode", sortable: true, sortValue: (r) => r.metode, accessor: (r) => <Badge size="sm" variant="light" color="neutral">{r.metode}</Badge> },
    {
      key: "jumlah",
      header: "Jumlah",
      align: "right",
      sortable: true,
      sortValue: (r) => (r.tipe === "Masuk" ? r.jumlah : -r.jumlah),
      accessor: (r) => (
        <span className={`font-semibold tabular-nums ${r.tipe === "Masuk" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
          {r.tipe === "Masuk" ? "+" : "−"}
          {formatRupiah(r.jumlah)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard label="Kas Masuk" value={formatRupiah(masuk)} caption="Pembayaran invoice lunas" icon={<ArrowDownLeft className="h-5 w-5" />} tone="success" valueTone="success" />
        <MetricCard label="Kas Keluar" value={formatRupiah(keluar)} caption="Pembelian & operasional" icon={<ArrowUpRight className="h-5 w-5" />} tone="error" valueTone="error" />
        <MetricCard label="Arus Kas Bersih" value={formatRupiah(masuk - keluar)} caption="Masuk dikurangi keluar" icon={<Landmark className="h-5 w-5" />} tone="primary" valueTone={masuk >= keluar ? "success" : "error"} />
      </div>

      <ComponentCard title="Riwayat Transaksi" desc="Bulan Oktober 2026">
        <Tabs
          variant="pill"
          items={[
            { value: "semua", label: "Semua" },
            { value: "Masuk", label: "Masuk" },
            { value: "Keluar", label: "Keluar" },
          ]}
          value={tab}
          onChange={setTab}
        />
        <DataTable
          rowKey={(r) => r.id}
          data={data}
          columns={columns}
          searchable
          searchPlaceholder="Cari keterangan atau referensi..."
          getSearchText={(r) => `${r.id} ${r.keterangan} ${r.referensi} ${r.metode}`}
          showRowNumber
          paginated
          defaultPageSize={10}
          striped
        />
      </ComponentCard>
    </div>
  );
}
