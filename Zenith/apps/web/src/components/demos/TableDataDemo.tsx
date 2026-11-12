"use client"

import { useEffect, useState } from "react"
import { Download } from "lucide-react"

import { Panel, Section } from "@/components/common/Panel"
import { Badge, Button, FilterableTable, useToast, type FilterableColumn } from "@/components/ui"
import { rupiah, tanggal } from "@/lib/format"
import { VARIAN_PEMBAYARAN, VARIAN_PESANAN } from "@/lib/status"
import { listOrders, type OrderRow } from "@/services/orders"

const FITUR = [
  "Kotak cari global (tekan / untuk fokus)",
  "Klik judul kolom untuk mengurutkan",
  "Menu Kolom untuk menyembunyikan kolom",
  "Centang baris untuk aksi massal",
  "Panah di kiri untuk membuka rincian",
  "Ganti jumlah baris per halaman",
]

export function TableDataDemo() {
  const toast = useToast()
  const [rows, setRows] = useState<OrderRow[]>([])
  useEffect(() => {
    listOrders().then(setRows)
  }, [])

  const columns: FilterableColumn<OrderRow>[] = [
    { key: "nomor", header: "Nomor", cell: (o) => <span className="font-semibold">{o.nomor}</span>, filterValue: (o) => o.nomor, sortValue: (o) => o.nomor },
    { key: "klien", header: "Klien", cell: (o) => o.klien.perusahaan, filterValue: (o) => o.klien.perusahaan, sortValue: (o) => o.klien.perusahaan },
    { key: "tanggal", header: "Tanggal", cell: (o) => tanggal(o.tanggal), sortValue: (o) => o.tanggal },
    { key: "total", header: "Total", cell: (o) => rupiah(o.total), sortValue: (o) => o.total, headClassName: "text-right", cellClassName: "text-right tabular-nums" },
    { key: "bayar", header: "Pembayaran", cell: (o) => <Badge variant={VARIAN_PEMBAYARAN[o.pembayaran]} size="sm">{o.pembayaran}</Badge>, filterValue: (o) => o.pembayaran, sortValue: (o) => o.pembayaran },
    { key: "status", header: "Status", cell: (o) => <Badge variant={VARIAN_PESANAN[o.status]} size="sm" dot>{o.status}</Badge>, filterValue: (o) => o.status, sortValue: (o) => o.status },
  ]

  return (
    <div className="space-y-5">
      <Section title="Fitur Data Table" description="Komponen FilterableTable di components/ui.">
        <ul className="grid grid-cols-1 gap-2 text-sm text-slate-600 dark:text-fg-secondary sm:grid-cols-2 lg:grid-cols-3">
          {FITUR.map((f) => (
            <li key={f} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />{f}</li>
          ))}
        </ul>
      </Section>
      <Panel>
        <FilterableTable
          columns={columns}
          rows={rows}
          rowKey={(o) => o.id}
          selectable
          pageSize={5}
          searchPlaceholder="Cari nomor, klien, status..."
          bulkActions={(keys) => (
            <Button size="sm" variant="outline" leftIcon={<Download className="h-3.5 w-3.5" />} onClick={() => toast.success(`${keys.size} baris diekspor (demo)`)}>
              Ekspor
            </Button>
          )}
          renderExpandableRow={(o) => (
            <p className="text-xs text-slate-600 dark:text-fg-secondary">
              {o.lines.map((l) => `${l.produk.nama} × ${l.qty}`).join(" · ")}
            </p>
          )}
        />
      </Panel>
    </div>
  )
}
