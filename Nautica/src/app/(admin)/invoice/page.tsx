"use client"

import { Download, Printer, Send } from "lucide-react"

import { AppShell } from "@/components/layout"
import { Badge, Button, Card, Divider, Table, TBody, TD, TH, THead, TR, Timeline, useToast } from "@/components/ui"
import { invoiceItems, PPN } from "@/data/invoice"
import { formatRupiah } from "@/lib/format"

const sub = invoiceItems.reduce((a, i) => a + i.q * i.p, 0)
const tax = sub * PPN

export default function InvoicePage() {
  const t = useToast()
  return (
    <AppShell
      title="Invoice #INV-2026-0031"
      crumbs={[{ label: "Keuangan" }, { label: "Invoice" }]}
      actions={
        <div className="flex gap-2">
          <Button variant="outline" leftIcon={<Printer className="size-4" />} onClick={() => window.print()}>
            Cetak
          </Button>
          <Button variant="outline" leftIcon={<Download className="size-4" />}>
            PDF
          </Button>
          <Button
            leftIcon={<Send className="size-4" />}
            onClick={() => t.success("Invoice terkirim", "Ke klien@majujaya.co.id")}
          >
            Kirim
          </Button>
        </div>
      }
    >
      <div className="grid gap-6 xl:grid-cols-3">
        <Card padding="none" className="overflow-hidden xl:col-span-2 print:shadow-none">
          <div className="flex flex-wrap items-start justify-between gap-4 bg-brand-gradient p-8 text-white">
            <div>
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-white/20">
                <span className="text-lg font-extrabold leading-none">N</span>
              </span>
              <p className="mt-3 text-xl font-extrabold">Nautica Studio</p>
              <p className="text-sm text-white/80">
                Jl. Merdeka No. 7, Jakarta
                <br />
                hello@nautica.id · +62 812 3456 7890
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-extrabold">INVOICE</p>
              <p className="text-sm text-white/80">#INV-2026-0031</p>
              <Badge tone="success" variant="solid" className="mt-2">
                Lunas
              </Badge>
            </div>
          </div>
          <div className="grid gap-6 p-8 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-fg-3">Ditagihkan ke</p>
              <p className="mt-1 text-sm font-semibold">PT Maju Jaya</p>
              <p className="text-sm text-fg-2">
                Jl. Sudirman Kav. 5, Jakarta
                <br />
                finance@majujaya.co.id
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-fg-3">Tanggal</p>
              <p className="mt-1 text-sm">
                Terbit: <b>12 Sep 2026</b>
              </p>
              <p className="text-sm">
                Jatuh tempo: <b>26 Sep 2026</b>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-fg-3">Pembayaran</p>
              <p className="mt-1 text-sm">
                Transfer BCA
                <br />
                <b>123 456 7890</b> a.n. Nautica Studio
              </p>
            </div>
          </div>
          <div className="px-8">
            <Table wrapperClassName="ring-1 ring-line">
              <THead>
                <tr>
                  <TH>Deskripsi</TH>
                  <TH className="text-center">Qty</TH>
                  <TH className="text-right">Harga</TH>
                  <TH className="text-right">Total</TH>
                </tr>
              </THead>
              <TBody>
                {invoiceItems.map((i) => (
                  <TR key={i.d}>
                    <TD className="font-medium">{i.d}</TD>
                    <TD className="text-center">{i.q}</TD>
                    <TD className="text-right">{formatRupiah(i.p)}</TD>
                    <TD className="text-right font-semibold">{formatRupiah(i.q * i.p)}</TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </div>
          <div className="flex justify-end p-8">
            <div className="w-full max-w-xs text-sm">
              <div className="flex justify-between py-1.5">
                <span className="text-fg-2">Subtotal</span>
                <span>{formatRupiah(sub)}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-fg-2">PPN 11%</span>
                <span>{formatRupiah(tax)}</span>
              </div>
              <Divider className="my-2" />
              <div className="flex justify-between py-1.5 text-lg font-extrabold">
                <span>Total</span>
                <span className="text-brand-gradient">{formatRupiah(sub + tax)}</span>
              </div>
            </div>
          </div>
          <p className="border-t border-line px-8 py-5 text-xs text-fg-3">
            Terima kasih atas kepercayaannya. Pembayaran setelah jatuh tempo dikenakan denda 2%/bulan.
          </p>
        </Card>
        <div className="flex flex-col gap-6 print:hidden">
          <Card padding="lg">
            <p className="text-sm text-fg-3">Total tagihan</p>
            <p className="mt-1 text-3xl font-extrabold">{formatRupiah(sub + tax)}</p>
            <div className="mt-4 flex gap-2">
              <Badge tone="success" dot>
                Lunas
              </Badge>
              <Badge tone="neutral">Transfer</Badge>
            </div>
          </Card>
          <Card padding="lg">
            <p className="mb-4 text-base font-bold">Riwayat</p>
            <Timeline
              items={[
                { title: "Dibuat", time: "12 Sep", tone: "neutral" },
                { title: "Dikirim ke klien", time: "12 Sep", tone: "info" },
                { title: "Dilihat klien", time: "13 Sep", tone: "warning" },
                {
                  title: "Pembayaran diterima",
                  time: "20 Sep",
                  tone: "success",
                  badge: (
                    <Badge size="sm" tone="success">
                      Lunas
                    </Badge>
                  ),
                },
              ]}
            />
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
