"use client"

import { useState } from "react"
import { Download, FileText, Printer, Send } from "lucide-react"
import { PPN } from "@zenith/shared"

import { ListHeader } from "@/components/common/ListHeader"
import { AppLogo, Badge, Button, Select, useToast } from "@/components/ui"
import { COMPANY } from "@/lib/app-config"
import { rupiah, tanggal } from "@/lib/format"
import { VARIAN_PEMBAYARAN } from "@/lib/status"
import { terbilangRupiah } from "@/lib/terbilang"
import type { OrderRow } from "@/services/orders"

export function InvoiceView({ orders, initialNomor }: { orders: OrderRow[]; initialNomor?: string }) {
  const toast = useToast()
  const [nomor, setNomor] = useState(initialNomor ?? "")
  const o = orders.find((x) => x.nomor === nomor) ?? orders[0]

  return (
    <div className="space-y-5">
      <div className="print:hidden">
        <ListHeader
          icon={FileText}
          title="Invoice"
          description="Pratinjau invoice siap cetak dari setiap pesanan."
          breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Pesanan", href: "/pesanan" }, { label: "Invoice" }]}
          action={
            <div className="flex flex-wrap items-center gap-2">
              <div className="w-56">
                <Select sizeVariant="sm" searchable options={orders.map((x) => ({ value: x.nomor, label: `${x.nomor} · ${x.klien.perusahaan}` }))} value={o.nomor} onChange={setNomor} />
              </div>
              <Button variant="outline" size="sm" leftIcon={<Send className="h-3.5 w-3.5" />} onClick={() => toast.success(`Invoice dikirim ke ${o.klien.email}`)}>
                Kirim
              </Button>
              <Button variant="outline" size="sm" leftIcon={<Download className="h-3.5 w-3.5" />} onClick={() => toast.info(`${o.nomor}.pdf sedang disiapkan`)}>
                PDF
              </Button>
              <Button size="sm" leftIcon={<Printer className="h-3.5 w-3.5" />} onClick={() => window.print()}>
                Cetak
              </Button>
            </div>
          }
        />
      </div>

      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-line dark:bg-surface sm:p-10 print:border-0 print:shadow-none">
        <header className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-8 dark:border-line sm:flex-row">
          <div>
            <AppLogo size="sm" showTagline={false} />
            <p className="mt-4 text-sm font-bold text-slate-800 dark:text-fg">{COMPANY.legalName}</p>
            <p className="max-w-xs text-xs leading-relaxed text-slate-500 dark:text-fg-muted">
              {COMPANY.address}
              <br />
              {COMPANY.phone} · {COMPANY.email}
            </p>
          </div>
          <div className="sm:text-right">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-fg">INVOICE</h2>
            <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-fg-secondary">{o.nomor}</p>
            <div className="mt-3">
              <Badge variant={VARIAN_PEMBAYARAN[o.pembayaran]}>{o.pembayaran}</Badge>
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6 py-8 text-sm sm:grid-cols-3">
          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">Ditagihkan kepada</p>
            <p className="font-bold text-slate-900 dark:text-fg">{o.klien.perusahaan}</p>
            <p className="text-slate-600 dark:text-fg-secondary">u.p. {o.klien.nama}</p>
            <p className="text-slate-500 dark:text-fg-muted">{o.klien.email}</p>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">Tanggal terbit</p>
            <p className="text-slate-800 dark:text-fg">{tanggal(o.tanggal)}</p>
            <p className="mb-1.5 mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Jatuh tempo</p>
            <p className="text-slate-800 dark:text-fg">{tanggal(o.jatuhTempo)}</p>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">Status pesanan</p>
            <p className="text-slate-800 dark:text-fg">{o.status}</p>
          </div>
        </section>

        <div className="overflow-x-auto rounded-xl border border-slate-200/70 dark:border-line">
          <table className="w-full text-sm">
            <thead className="bg-[var(--accent-50)] text-[11px] font-bold uppercase text-slate-600 dark:bg-surface-hover dark:text-fg-secondary">
              <tr>
                <th className="px-4 py-3 text-left">Produk</th>
                <th className="px-4 py-3 text-right">Harga</th>
                <th className="px-4 py-3 text-right">Qty</th>
                <th className="px-4 py-3 text-right">Diskon</th>
                <th className="px-4 py-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-line">
              {o.lines.map((l) => (
                <tr key={l.produk.id}>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-800 dark:text-fg">{l.produk.nama}</p>
                    <p className="text-[11px] text-slate-400">{l.produk.sku}</p>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{rupiah(l.produk.harga)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{l.qty}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{l.diskon ? `${l.diskon * 100}%` : "—"}</td>
                  <td className="px-4 py-3 text-right font-semibold tabular-nums">{rupiah(l.subtotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-sm text-xs italic text-slate-500 dark:text-fg-muted">Terbilang: {terbilangRupiah(o.total)}</p>
          <dl className="w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd className="tabular-nums">{rupiah(o.subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">PPN {PPN * 100}%</dt><dd className="tabular-nums">{rupiah(o.pajak)}</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-black text-slate-900 dark:border-line dark:text-fg">
              <dt>Total</dt>
              <dd className="tabular-nums">{rupiah(o.total)}</dd>
            </div>
          </dl>
        </div>
      </article>
    </div>
  )
}
