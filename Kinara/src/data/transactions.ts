import { hitungPesanan, pesanan } from "./orders";

/** Transaksi kas dummy: pembayaran invoice lunas (masuk) + pengeluaran operasional (keluar). */

export type MetodeBayar = "Tunai" | "Transfer Bank" | "QRIS" | "Kartu Debit";

export type Transaksi = {
  id: string;
  tanggal: string;
  keterangan: string;
  referensi: string;
  metode: MetodeBayar;
  tipe: "Masuk" | "Keluar";
  jumlah: number;
};

const metodeKanal: Record<string, MetodeBayar> = { POS: "QRIS", Online: "Transfer Bank", Sales: "Transfer Bank" };

const pembayaran: Transaksi[] = pesanan
  .filter((p) => p.invoice.status === "Lunas")
  .map((p, i) => ({
    id: `TRX-${5100 + i}`,
    tanggal: p.tanggal,
    keterangan: `Pembayaran ${p.id}`,
    referensi: p.invoice.nomor,
    metode: metodeKanal[p.kanal],
    tipe: "Masuk" as const,
    jumlah: hitungPesanan(p).total,
  }));

const pengeluaran: Transaksi[] = [
  { id: "TRX-5090", tanggal: "2026-10-25", keterangan: "Pembelian stok elektronik", referensi: "PO-2610-011", metode: "Transfer Bank", tipe: "Keluar", jumlah: 38_400_000 },
  { id: "TRX-5091", tanggal: "2026-10-20", keterangan: "Biaya pengiriman ekspedisi", referensi: "EXP-2610-07", metode: "Transfer Bank", tipe: "Keluar", jumlah: 4_250_000 },
  { id: "TRX-5092", tanggal: "2026-10-15", keterangan: "Sewa gudang Oktober", referensi: "SWA-2610", metode: "Transfer Bank", tipe: "Keluar", jumlah: 12_000_000 },
  { id: "TRX-5093", tanggal: "2026-10-10", keterangan: "Kas kecil toko", referensi: "KAS-2610-02", metode: "Tunai", tipe: "Keluar", jumlah: 1_500_000 },
];

export const transaksi: Transaksi[] = [...pembayaran, ...pengeluaran].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
