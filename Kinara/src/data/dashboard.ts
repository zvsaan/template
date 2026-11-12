/**
 * Data dummy untuk halaman Dashboard (tema toko online). Semua angka di sini
 * saling konsisten: total metrik = jumlah tren, dst. Ganti dengan hasil
 * API/database — komponen dashboard hanya membaca bentuk data ini.
 *
 * Tanggal sengaja ditulis tetap (bukan dari `new Date()`): halaman ini
 * di-render di server lalu di browser, dan tanggal yang dihitung di dua
 * tempat itu bisa berbeda sehingga memicu hydration mismatch.
 */

import { produk, statusStok } from "./products";

/** Penjualan 12 bulan terakhir; `bulan` berformat YYYY-MM. */
export const tren = [
  { bulan: "2025-11", pesanan: 168, pendapatan: 98_400_000 },
  { bulan: "2025-12", pesanan: 385, pendapatan: 214_700_000 },
  { bulan: "2026-01", pesanan: 201, pendapatan: 121_300_000 },
  { bulan: "2026-02", pesanan: 298, pendapatan: 176_900_000 },
  { bulan: "2026-03", pesanan: 187, pendapatan: 109_200_000 },
  { bulan: "2026-04", pesanan: 195, pendapatan: 118_600_000 },
  { bulan: "2026-05", pesanan: 291, pendapatan: 169_800_000 },
  { bulan: "2026-06", pesanan: 310, pendapatan: 182_100_000 },
  { bulan: "2026-07", pesanan: 415, pendapatan: 241_500_000 },
  { bulan: "2026-08", pesanan: 390, pendapatan: 226_300_000 },
  { bulan: "2026-09", pesanan: 356, pendapatan: 205_900_000 },
  { bulan: "2026-10", pesanan: 402, pendapatan: 236_200_000 },
];

const bulanIni = tren[tren.length - 1];
const bulanLalu = tren[tren.length - 2];

export const ringkasan = {
  pelanggan: 3_782,
  pelangganBulanLalu: 3_407,
  pesananBulanIni: bulanIni.pesanan,
  pesananBulanLalu: bulanLalu.pesanan,
  pendapatanBulanIni: bulanIni.pendapatan,
  pendapatanBulanLalu: bulanLalu.pendapatan,
  produkAktif: produk.filter((p) => p.aktif).length,
  produkAktifBulanLalu: 13,
  produkStokMenipis: produk.filter((p) => statusStok(p) !== "Aman").length,
};

export const target = {
  /** Target pendapatan bulan berjalan */
  nominal: 300_000_000,
  tercapai: bulanIni.pendapatan,
  hariIni: 11_850_000,
};

export const kategoriPenjualan = [
  { kategori: "Elektronik", jumlah: 812_400_000 },
  { kategori: "Pakaian", jumlah: 486_200_000 },
  { kategori: "Rumah Tangga", jumlah: 341_900_000 },
  { kategori: "Kecantikan", jumlah: 268_300_000 },
  { kategori: "Olahraga", jumlah: 187_600_000 },
  { kategori: "3 kategori lain", jumlah: 104_500_000 },
];

export const demografi = [
  { wilayah: "DKI Jakarta", pelanggan: 1_248 },
  { wilayah: "Jawa Barat", pelanggan: 893 },
  { wilayah: "Jawa Timur", pelanggan: 621 },
  { wilayah: "Sumatera Utara", pelanggan: 402 },
  { wilayah: "Lainnya", pelanggan: 618 },
];
