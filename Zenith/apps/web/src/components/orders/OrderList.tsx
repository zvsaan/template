"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ClipboardList,
  Clock,
  Eye,
  Pencil,
  Plus,
  Printer,
  ShoppingBag,
  Trash2,
  Wallet,
  XCircle,
} from "lucide-react";

import { ListHeader } from "@/components/common/ListHeader";
import { Panel } from "@/components/common/Panel";
import { PeriodSelect } from "@/components/common/PeriodSelect";
import { StatCard, StatGrid } from "@/components/common/StatCard";
import {
  Badge,
  Button,
  FilterableTable,
  RowActions,
  useConfirm,
  useToast,
  type FilterableColumn,
} from "@/components/ui";
import { pintasanDaftar, usePintasanTambah } from "@/components/ui/Daftar";
import { rupiah, rupiahRingkas, tanggal } from "@/lib/format";
import { dalamPeriode, type Periode } from "@/lib/period";
import { VARIAN_PEMBAYARAN, VARIAN_PESANAN } from "@/lib/status";
import type { OrderRow } from "@/services/orders";

export function OrderList({ orders }: { orders: OrderRow[] }) {
  const router = useRouter();
  const toast = useToast();
  const confirm = useConfirm();
  const [periode, setPeriode] = useState<Periode>("this_month");

  usePintasanTambah(() => router.push("/pesanan/tambah"));

  const rows = useMemo(
    () => orders.filter((o) => dalamPeriode(o.tanggal, periode)),
    [orders, periode],
  );
  const aktif = rows.filter((o) => o.status !== "Dibatalkan");

  const hapus = async (o: OrderRow) => {
    const ok = await confirm({
      title: `Hapus ${o.nomor}?`,
      message: "Pesanan yang dihapus tidak bisa dikembalikan.",
      confirmLabel: "Hapus",
      tone: "danger",
    });
    if (ok) toast.success(`${o.nomor} dihapus (demo)`);
  };

  const columns: FilterableColumn<OrderRow>[] = [
    {
      key: "no",
      header: "No.",
      sortable: false,
      cell: (_, i) => (
        <span className="tabular-nums text-slate-500">{i + 1}</span>
      ),
      headClassName: "w-12",
    },
    {
      key: "nomor",
      header: "Nomor",
      cell: (o) => (
        <div>
          <Link
            href={`/pesanan/invoice?nomor=${o.nomor}`}
            className="font-mono text-xs font-bold text-accent-600 hover:underline dark:text-accent-400"
          >
            {o.nomor}
          </Link>
          <p className="text-[11px] text-slate-400">
            Jatuh tempo {tanggal(o.jatuhTempo)}
          </p>
        </div>
      ),
      filterValue: (o) => o.nomor,
      sortValue: (o) => o.nomor,
    },
    {
      key: "tanggal",
      header: "Tanggal",
      cell: (o) => tanggal(o.tanggal),
      sortValue: (o) => o.tanggal,
    },
    {
      key: "klien",
      header: "Klien",
      cell: (o) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-slate-800 dark:text-fg">
            {o.klien.perusahaan}
          </p>
          <p className="truncate text-[11px] text-slate-400">{o.klien.nama}</p>
        </div>
      ),
      filterValue: (o) => `${o.klien.perusahaan} ${o.klien.nama}`,
      sortValue: (o) => o.klien.perusahaan,
    },
    {
      key: "item",
      header: "Item",
      cell: (o) => `${o.jumlahItem} item`,
      sortValue: (o) => o.jumlahItem,
    },
    {
      key: "total",
      header: "Total",
      cell: (o) => (
        <span className="tabular-nums font-semibold">{rupiah(o.total)}</span>
      ),
      sortValue: (o) => o.total,
      headClassName: "text-right",
      cellClassName: "text-right",
    },
    {
      key: "pembayaran",
      header: "Pembayaran",
      cell: (o) => (
        <Badge variant={VARIAN_PEMBAYARAN[o.pembayaran]} size="sm">
          {o.pembayaran}
        </Badge>
      ),
      filterValue: (o) => o.pembayaran,
      sortValue: (o) => o.pembayaran,
    },
    {
      key: "status",
      header: "Status",
      cell: (o) => (
        <Badge variant={VARIAN_PESANAN[o.status]} size="sm" dot>
          {o.status}
        </Badge>
      ),
      filterValue: (o) => o.status,
      sortValue: (o) => o.status,
    },
    {
      key: "aksi",
      header: "Aksi",
      sortable: false,
      headClassName: "text-right",
      cell: (o) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => router.push(`/pesanan/invoice?nomor=${o.nomor}`)}
            aria-label={`Cetak ${o.nomor}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 shadow-2xs hover:bg-slate-50 dark:border-line dark:bg-surface dark:text-fg-secondary"
          >
            <Printer className="h-4 w-4" />
          </button>
          <RowActions
            items={[
              {
                label: "Lihat invoice",
                icon: Eye,
                onClick: () => router.push(`/pesanan/invoice?nomor=${o.nomor}`),
              },
              {
                label: "Ubah",
                icon: Pencil,
                onClick: () => router.push("/pesanan/tambah"),
              },
              {
                label: "Hapus",
                icon: Trash2,
                danger: true,
                onClick: () => hapus(o),
              },
            ]}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <ListHeader
        icon={ShoppingBag}
        title="Pesanan"
        description="Pesanan penjualan dari seluruh klien."
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Aplikasi" },
          { label: "Pesanan" },
        ]}
        action={
          <Link href="/pesanan/tambah">
            <Button
              variant="primary"
              size="sm"
              pintasan="Ctrl+N"
              leftIcon={<Plus className="h-3.5 w-3.5" />}
            >
              Tambah
            </Button>
          </Link>
        }
      />

      <StatGrid>
        <StatCard
          icon={ClipboardList}
          label="Total Pesanan"
          value={rows.length}
          caption="dokumen"
        />
        <StatCard
          icon={Wallet}
          tone="emerald"
          label="Nilai Pesanan"
          value={rupiahRingkas(aktif.reduce((t, o) => t + o.total, 0))}
          caption={`dari ${aktif.length} pesanan aktif`}
        />
        <StatCard
          icon={Clock}
          tone="amber"
          label="Sedang Diproses"
          value={rows.filter((o) => o.status === "Diproses").length}
          caption="pesanan"
        />
        <StatCard
          icon={XCircle}
          tone="rose"
          label="Dibatalkan"
          value={rows.filter((o) => o.status === "Dibatalkan").length}
          caption="pesanan"
        />
      </StatGrid>

      <Panel>
        <FilterableTable
          columns={columns}
          rows={rows}
          rowKey={(o) => o.id}
          searchPlaceholder="Cari nomor, klien, atau status..."
          emptyMessage="Tidak ada pesanan pada periode ini."
          toolbar={<PeriodSelect value={periode} onChange={setPeriode} />}
          pintasan={pintasanDaftar({ tambah: "Tambah pesanan" }).filter(
            (p) => p.tombol[0] !== "/",
          )}
          renderExpandableRow={(o) => (
            <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-line">
              <table className="w-full text-xs">
                <thead className="bg-slate-50/80 dark:bg-surface-hover/40">
                  <tr className="text-left text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-fg-muted">
                    <th className="px-3 py-2">Kode</th>
                    <th className="px-3 py-2">Produk</th>
                    <th className="px-3 py-2">Kategori</th>
                    <th className="px-3 py-2 text-right">Qty</th>
                    <th className="px-3 py-2 text-right">Harga</th>
                    <th className="px-3 py-2 text-right">Diskon</th>
                    <th className="px-3 py-2 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-line">
                  {o.lines.map((l) => (
                    <tr key={l.produk.id}>
                      <td className="px-3 py-2 font-mono text-[10px] font-semibold text-slate-500">
                        {l.produk.sku}
                      </td>
                      <td className="px-3 py-2 font-medium text-slate-800 dark:text-fg">
                        {l.produk.nama}
                      </td>
                      <td className="px-3 py-2 text-slate-500 dark:text-fg-muted">
                        {l.produk.kategori}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">
                        {l.qty}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums">
                        {rupiah(l.produk.harga)}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums text-slate-500">
                        {l.diskon ? `${l.diskon * 100}%` : "—"}
                      </td>
                      <td className="px-3 py-2 text-right font-bold tabular-nums">
                        {rupiah(l.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        />
      </Panel>
    </div>
  );
}
