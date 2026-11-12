import type { Order, Product } from "@zenith/shared"

export const products: Product[] = [
  { id: "prd-01", sku: "LIC-ERP", nama: "Lisensi ERP (per pengguna)", kategori: "Lisensi", harga: 1_250_000 },
  { id: "prd-02", sku: "LIC-POS", nama: "Lisensi POS (per outlet)", kategori: "Lisensi", harga: 850_000 },
  { id: "prd-03", sku: "SVC-IMP", nama: "Jasa Implementasi", kategori: "Jasa", harga: 15_000_000 },
  { id: "prd-04", sku: "SVC-TRN", nama: "Pelatihan Pengguna (per sesi)", kategori: "Jasa", harga: 3_500_000 },
  { id: "prd-05", sku: "SVC-CST", nama: "Kustomisasi Modul", kategori: "Jasa", harga: 8_000_000 },
  { id: "prd-06", sku: "HW-TAB", nama: "Tablet Kasir 10 inci", kategori: "Perangkat", harga: 3_200_000 },
  { id: "prd-07", sku: "HW-PRN", nama: "Printer Struk Thermal", kategori: "Perangkat", harga: 1_150_000 },
  { id: "prd-08", sku: "SUB-CLD", nama: "Cloud Hosting (per bulan)", kategori: "Langganan", harga: 2_400_000 },
  { id: "prd-09", sku: "SUB-SUP", nama: "Support Prioritas (per bulan)", kategori: "Langganan", harga: 1_800_000 },
  { id: "prd-10", sku: "SVC-MIG", nama: "Migrasi Data", kategori: "Jasa", harga: 6_500_000 },
]

/** Tanggal ditulis tetap (bukan `new Date()`) agar render server = browser. */
export const orders: Order[] = [
  { id: "o-01", nomor: "SO-2610-018", klienId: "c-01", tanggal: "2026-10-27", jatuhTempo: "2026-11-26", status: "Diproses", pembayaran: "Belum Dibayar", items: [{ produkId: "prd-01", qty: 25 }, { produkId: "prd-08", qty: 12 }] },
  { id: "o-02", nomor: "SO-2610-017", klienId: "c-04", tanggal: "2026-10-26", jatuhTempo: "2026-11-09", status: "Dikirim", pembayaran: "Sebagian", items: [{ produkId: "prd-02", qty: 8 }, { produkId: "prd-06", qty: 8 }, { produkId: "prd-07", qty: 8 }] },
  { id: "o-03", nomor: "SO-2610-016", klienId: "c-08", tanggal: "2026-10-25", jatuhTempo: "2026-11-24", status: "Draft", pembayaran: "Belum Dibayar", items: [{ produkId: "prd-05", qty: 3 }, { produkId: "prd-09", qty: 6 }] },
  { id: "o-04", nomor: "SO-2610-015", klienId: "c-05", tanggal: "2026-10-24", jatuhTempo: "2026-11-23", status: "Selesai", pembayaran: "Lunas", items: [{ produkId: "prd-03", qty: 1 }, { produkId: "prd-04", qty: 4 }] },
  { id: "o-05", nomor: "SO-2610-014", klienId: "c-02", tanggal: "2026-10-22", jatuhTempo: "2026-11-05", status: "Selesai", pembayaran: "Lunas", items: [{ produkId: "prd-02", qty: 5, diskon: 0.05 }, { produkId: "prd-07", qty: 5 }] },
  { id: "o-06", nomor: "SO-2610-013", klienId: "c-07", tanggal: "2026-10-20", jatuhTempo: "2026-11-19", status: "Diproses", pembayaran: "Sebagian", items: [{ produkId: "prd-01", qty: 40, diskon: 0.1 }, { produkId: "prd-10", qty: 1 }] },
  { id: "o-07", nomor: "SO-2610-012", klienId: "c-10", tanggal: "2026-10-18", jatuhTempo: "2026-10-25", status: "Dibatalkan", pembayaran: "Belum Dibayar", items: [{ produkId: "prd-08", qty: 6 }] },
  { id: "o-08", nomor: "SO-2610-011", klienId: "c-03", tanggal: "2026-10-15", jatuhTempo: "2026-11-14", status: "Selesai", pembayaran: "Lunas", items: [{ produkId: "prd-05", qty: 2 }, { produkId: "prd-04", qty: 2 }] },
  { id: "o-09", nomor: "SO-2610-010", klienId: "c-11", tanggal: "2026-10-12", jatuhTempo: "2026-10-26", status: "Dikirim", pembayaran: "Belum Dibayar", items: [{ produkId: "prd-01", qty: 12 }, { produkId: "prd-04", qty: 1 }] },
  { id: "o-10", nomor: "SO-2610-009", klienId: "c-09", tanggal: "2026-10-09", jatuhTempo: "2026-11-08", status: "Selesai", pembayaran: "Lunas", items: [{ produkId: "prd-03", qty: 2 }, { produkId: "prd-10", qty: 1 }] },
  { id: "o-11", nomor: "SO-2610-008", klienId: "c-12", tanggal: "2026-10-06", jatuhTempo: "2026-11-05", status: "Diproses", pembayaran: "Belum Dibayar", items: [{ produkId: "prd-01", qty: 30 }, { produkId: "prd-09", qty: 12 }] },
  { id: "o-12", nomor: "SO-2610-007", klienId: "c-01", tanggal: "2026-10-03", jatuhTempo: "2026-10-17", status: "Selesai", pembayaran: "Lunas", items: [{ produkId: "prd-04", qty: 3 }] },
  { id: "o-13", nomor: "SO-2609-031", klienId: "c-06", tanggal: "2026-09-28", jatuhTempo: "2026-10-12", status: "Selesai", pembayaran: "Lunas", items: [{ produkId: "prd-02", qty: 2 }, { produkId: "prd-06", qty: 2 }] },
  { id: "o-14", nomor: "SO-2609-030", klienId: "c-04", tanggal: "2026-09-24", jatuhTempo: "2026-10-08", status: "Selesai", pembayaran: "Lunas", items: [{ produkId: "prd-08", qty: 12 }] },
]
