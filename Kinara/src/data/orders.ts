import { pelangganById } from "./customers";
import { produkById } from "./products";

/**
 * Pesanan & invoice dummy. Total tidak disimpan — dihitung dari item supaya
 * angka di daftar, detail invoice, dan dashboard selalu sama.
 *
 * Tanggal ditulis tetap (bukan `new Date()`) agar render server = browser.
 */

export type StatusPesanan = "Baru" | "Diproses" | "Dikirim" | "Selesai" | "Dibatalkan";
export type StatusInvoice = "Lunas" | "Belum Dibayar" | "Jatuh Tempo";
export type KanalPesanan = "Online" | "POS" | "Sales";

export type ItemPesanan = { produkId: string; qty: number; diskon?: number };

export type Pesanan = {
  id: string;
  pelangganId: string;
  tanggal: string;
  kanal: KanalPesanan;
  status: StatusPesanan;
  items: ItemPesanan[];
  invoice: { nomor: string; jatuhTempo: string; status: StatusInvoice };
};

export const PPN = 0.11;

export const pesanan: Pesanan[] = [
  { id: "ORD-1042", pelangganId: "cus-01", tanggal: "2026-10-27", kanal: "Online", status: "Baru", items: [{ produkId: "prd-01", qty: 1 }, { produkId: "prd-04", qty: 2 }], invoice: { nomor: "INV-2610-042", jatuhTempo: "2026-11-10", status: "Belum Dibayar" } },
  { id: "ORD-1041", pelangganId: "cus-07", tanggal: "2026-10-27", kanal: "Sales", status: "Diproses", items: [{ produkId: "prd-02", qty: 10, diskon: 0.05 }, { produkId: "prd-03", qty: 10 }], invoice: { nomor: "INV-2610-041", jatuhTempo: "2026-11-26", status: "Belum Dibayar" } },
  { id: "ORD-1040", pelangganId: "cus-03", tanggal: "2026-10-26", kanal: "POS", status: "Selesai", items: [{ produkId: "prd-12", qty: 1 }, { produkId: "prd-13", qty: 1 }], invoice: { nomor: "INV-2610-040", jatuhTempo: "2026-10-26", status: "Lunas" } },
  { id: "ORD-1039", pelangganId: "cus-04", tanggal: "2026-10-26", kanal: "Sales", status: "Dikirim", items: [{ produkId: "prd-07", qty: 60, diskon: 0.1 }, { produkId: "prd-05", qty: 20, diskon: 0.1 }], invoice: { nomor: "INV-2610-039", jatuhTempo: "2026-11-09", status: "Belum Dibayar" } },
  { id: "ORD-1038", pelangganId: "cus-05", tanggal: "2026-10-25", kanal: "Online", status: "Dibatalkan", items: [{ produkId: "prd-08", qty: 1 }], invoice: { nomor: "INV-2610-038", jatuhTempo: "2026-11-08", status: "Belum Dibayar" } },
  { id: "ORD-1037", pelangganId: "cus-08", tanggal: "2026-10-25", kanal: "POS", status: "Selesai", items: [{ produkId: "prd-10", qty: 2 }, { produkId: "prd-11", qty: 2 }], invoice: { nomor: "INV-2610-037", jatuhTempo: "2026-10-25", status: "Lunas" } },
  { id: "ORD-1036", pelangganId: "cus-02", tanggal: "2026-10-24", kanal: "Sales", status: "Selesai", items: [{ produkId: "prd-01", qty: 5, diskon: 0.07 }], invoice: { nomor: "INV-2610-036", jatuhTempo: "2026-10-24", status: "Lunas" } },
  { id: "ORD-1035", pelangganId: "cus-06", tanggal: "2026-10-22", kanal: "Sales", status: "Dikirim", items: [{ produkId: "prd-14", qty: 40, diskon: 0.08 }, { produkId: "prd-15", qty: 30, diskon: 0.08 }], invoice: { nomor: "INV-2610-035", jatuhTempo: "2026-10-22", status: "Jatuh Tempo" } },
  { id: "ORD-1034", pelangganId: "cus-09", tanggal: "2026-10-21", kanal: "Online", status: "Selesai", items: [{ produkId: "prd-06", qty: 1 }, { produkId: "prd-07", qty: 3 }], invoice: { nomor: "INV-2610-034", jatuhTempo: "2026-10-21", status: "Lunas" } },
  { id: "ORD-1033", pelangganId: "cus-10", tanggal: "2026-10-18", kanal: "Sales", status: "Selesai", items: [{ produkId: "prd-10", qty: 50, diskon: 0.1 }], invoice: { nomor: "INV-2610-033", jatuhTempo: "2026-10-18", status: "Lunas" } },
  { id: "ORD-1032", pelangganId: "cus-07", tanggal: "2026-10-12", kanal: "Sales", status: "Selesai", items: [{ produkId: "prd-02", qty: 8 }], invoice: { nomor: "INV-2610-032", jatuhTempo: "2026-10-12", status: "Jatuh Tempo" } },
  { id: "ORD-1031", pelangganId: "cus-01", tanggal: "2026-10-08", kanal: "POS", status: "Selesai", items: [{ produkId: "prd-04", qty: 1 }, { produkId: "prd-14", qty: 2 }], invoice: { nomor: "INV-2610-031", jatuhTempo: "2026-10-08", status: "Lunas" } },
];

export type BarisItem = { produkId: string; nama: string; sku: string; harga: number; qty: number; diskon: number; subtotal: number };

/** Rincian item + subtotal, diskon, PPN, dan total sebuah pesanan. */
export function hitungPesanan(p: Pesanan) {
  const baris: BarisItem[] = p.items.map((it) => {
    const prd = produkById(it.produkId)!;
    const diskon = it.diskon ?? 0;
    return { produkId: prd.id, nama: prd.nama, sku: prd.sku, harga: prd.harga, qty: it.qty, diskon, subtotal: Math.round(prd.harga * it.qty * (1 - diskon)) };
  });
  const subtotal = baris.reduce((t, b) => t + b.subtotal, 0);
  const pajak = Math.round(subtotal * PPN);
  return { baris, subtotal, pajak, total: subtotal + pajak };
}

/** Pesanan lengkap dengan data pelanggan dan total — bentuk yang dipakai tabel. */
export const pesananLengkap = pesanan.map((p) => {
  const plg = pelangganById(p.pelangganId)!;
  const { total, baris } = hitungPesanan(p);
  return { ...p, pelanggan: plg, total, jumlahItem: baris.reduce((t, b) => t + b.qty, 0), produkUtama: baris[0].nama };
});

export type PesananLengkap = (typeof pesananLengkap)[number];

export const pesananByInvoice = (nomor: string) => pesanan.find((p) => p.invoice.nomor === nomor);
