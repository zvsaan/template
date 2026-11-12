import type { OrderStatus, PaymentStatus, ProjectStatus, UserStatus } from "@zenith/shared"

type Varian = "primary" | "secondary" | "success" | "warning" | "danger" | "info"

/** Warna badge per status — dipusatkan agar sama di semua halaman. */
export const VARIAN_PESANAN: Record<OrderStatus, Varian> = {
  Draft: "secondary",
  Diproses: "warning",
  Dikirim: "info",
  Selesai: "success",
  Dibatalkan: "danger",
}

export const VARIAN_PEMBAYARAN: Record<PaymentStatus, Varian> = {
  Lunas: "success",
  Sebagian: "warning",
  "Belum Dibayar": "danger",
}

export const VARIAN_PROYEK: Record<ProjectStatus, Varian> = {
  Perencanaan: "secondary",
  Berjalan: "primary",
  Tertunda: "warning",
  Selesai: "success",
}

export const VARIAN_PENGGUNA: Record<UserStatus, Varian> = {
  Aktif: "success",
  Diundang: "info",
  Nonaktif: "secondary",
}
