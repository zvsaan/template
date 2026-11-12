"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer, Send } from "lucide-react";
import Logo from "@/components/common/Logo";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast/ToastContext";
import { siteConfig } from "@/config/site";
import { pelangganById } from "@/data/customers";
import { hitungPesanan, PPN, type Pesanan } from "@/data/orders";
import { formatRupiah, formatTanggal } from "@/lib/format";
import { warnaStatusInvoice } from "@/lib/status";

export default function InvoiceDetail({ pesanan }: { pesanan: Pesanan }) {
  const toast = useToast();
  const plg = pelangganById(pesanan.pelangganId)!;
  const { baris, subtotal, pajak, total } = hitungPesanan(pesanan);
  const { invoice } = pesanan;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/invoices" className="inline-flex items-center gap-2 text-sm text-(--text-caption) hover:text-(--color-primary)">
          <ArrowLeft className="h-4 w-4" /> Kembali ke daftar invoice
        </Link>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" startIcon={<Send className="h-4 w-4" />} onClick={() => toast.success(`Invoice dikirim ke ${plg.email}`)}>
            Kirim
          </Button>
          <Button variant="outline" size="sm" startIcon={<Download className="h-4 w-4" />} onClick={() => toast.success(`${invoice.nomor}.pdf sedang disiapkan`)}>
            Unduh PDF
          </Button>
          <Button size="sm" startIcon={<Printer className="h-4 w-4" />} onClick={() => window.print()}>
            Cetak
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-(--border-default) bg-(--surface-card) p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 border-b border-(--border-light) pb-8 sm:flex-row">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-(--text-caption)">
              Jl. Sudirman No. 21, Jakarta Selatan
              <br />
              {siteConfig.user.email}
            </p>
          </div>
          <div className="sm:text-right">
            <h2 className="text-2xl font-bold text-(--text-heading)">INVOICE</h2>
            <p className="mt-1 font-medium text-(--text-body)">{invoice.nomor}</p>
            <div className="mt-3">
              <Badge color={warnaStatusInvoice[invoice.status]}>{invoice.status}</Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-3">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-(--text-caption)">Ditagihkan kepada</p>
            <p className="font-semibold text-(--text-heading)">{plg.nama}</p>
            {plg.perusahaan && <p className="text-sm text-(--text-body)">{plg.perusahaan}</p>}
            <p className="text-sm text-(--text-caption)">{plg.email}</p>
            <p className="text-sm text-(--text-caption)">{plg.telepon}</p>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-(--text-caption)">Tanggal terbit</p>
            <p className="text-sm text-(--text-heading)">{formatTanggal(pesanan.tanggal)}</p>
            <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-(--text-caption)">Jatuh tempo</p>
            <p className="text-sm text-(--text-heading)">{formatTanggal(invoice.jatuhTempo)}</p>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-(--text-caption)">No. Pesanan</p>
            <p className="text-sm text-(--text-heading)">{pesanan.id}</p>
            <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-(--text-caption)">Kanal</p>
            <p className="text-sm text-(--text-heading)">{pesanan.kanal}</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-(--border-default)">
          <Table>
            <TableHeader className="bg-(--surface-muted)">
              <TableRow>
                {["#", "Produk", "Harga", "Qty", "Diskon", "Subtotal"].map((h, i) => (
                  <TableCell key={h} isHeader className={`px-4 py-3 text-xs font-semibold uppercase text-(--text-caption) ${i >= 2 ? "text-right" : "text-left"}`}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-(--border-light)">
              {baris.map((b, i) => (
                <TableRow key={b.produkId}>
                  <TableCell className="px-4 py-3 text-sm text-(--text-caption)">{i + 1}</TableCell>
                  <TableCell className="px-4 py-3">
                    <p className="text-sm font-medium text-(--text-heading)">{b.nama}</p>
                    <p className="text-xs text-(--text-caption)">{b.sku}</p>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-right text-sm tabular-nums">{formatRupiah(b.harga)}</TableCell>
                  <TableCell className="px-4 py-3 text-right text-sm tabular-nums">{b.qty}</TableCell>
                  <TableCell className="px-4 py-3 text-right text-sm tabular-nums">{b.diskon ? `${Math.round(b.diskon * 100)}%` : "—"}</TableCell>
                  <TableCell className="px-4 py-3 text-right text-sm font-medium tabular-nums">{formatRupiah(b.subtotal)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-6 flex justify-end">
          <dl className="w-full max-w-xs space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-(--text-caption)">Subtotal</dt><dd className="tabular-nums">{formatRupiah(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-(--text-caption)">PPN {PPN * 100}%</dt><dd className="tabular-nums">{formatRupiah(pajak)}</dd></div>
            <div className="flex justify-between border-t border-(--border-default) pt-3 text-lg font-bold text-(--text-heading)">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatRupiah(total)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 rounded-xl bg-(--surface-muted) p-4 text-sm text-(--text-caption)">
          <p className="font-medium text-(--text-heading)">Pembayaran</p>
          <p className="mt-1">Transfer ke BCA 123-456-7890 a.n. {siteConfig.name}. Cantumkan nomor invoice pada berita transfer.</p>
        </div>
      </div>
    </div>
  );
}
