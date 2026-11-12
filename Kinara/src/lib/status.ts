import type { StatusInvoice, StatusPesanan } from "@/data/orders";
import type { StatusStok } from "@/data/products";

type WarnaBadge = "primary" | "success" | "warning" | "error" | "info" | "neutral";

/** Warna badge status dipusatkan di sini agar sama di semua halaman. */
export const warnaStatusPesanan: Record<StatusPesanan, WarnaBadge> = {
  Baru: "info",
  Diproses: "warning",
  Dikirim: "primary",
  Selesai: "success",
  Dibatalkan: "error",
};

export const warnaStatusInvoice: Record<StatusInvoice, WarnaBadge> = {
  Lunas: "success",
  "Belum Dibayar": "warning",
  "Jatuh Tempo": "error",
};

export const warnaStatusStok: Record<StatusStok, WarnaBadge> = {
  Aman: "success",
  Menipis: "warning",
  Habis: "error",
};
