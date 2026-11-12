/**
 * Tipe & konstanta bersama apps/web dan apps/api.
 *
 * Satu definisi untuk bentuk data di kedua sisi: halaman web membaca tipe ini
 * lewat services/, dan modul NestJS memakai tipe yang sama untuk DTO-nya —
 * sehingga web dan API tidak bisa diam-diam berbeda pendapat soal bentuk data.
 */

/* ─── Respons API ───────────────────────────────────────────────────────── */

export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

/* ─── Pengguna & akses ──────────────────────────────────────────────────── */

export const USER_STATUS = ["Aktif", "Diundang", "Nonaktif"] as const
export type UserStatus = (typeof USER_STATUS)[number]

export interface User {
  id: string
  nama: string
  email: string
  roleId: string
  status: UserStatus
  terakhirAktif: string
  avatar?: string
}

export interface Role {
  id: string
  nama: string
  deskripsi: string
  /** Kode izin, mis. "pesanan.lihat" — dipakai juga untuk menyaring menu. */
  izin: string[]
}

/* ─── Klien & proyek ────────────────────────────────────────────────────── */

export const CLIENT_SEGMENTS = ["Korporat", "UMKM", "Pemerintah", "Startup"] as const
export type ClientSegment = (typeof CLIENT_SEGMENTS)[number]

export interface Client {
  id: string
  kode: string
  nama: string
  perusahaan: string
  email: string
  telepon: string
  kota: string
  segmen: ClientSegment
  aktif: boolean
  bergabung: string
}

export const PROJECT_STATUS = ["Perencanaan", "Berjalan", "Tertunda", "Selesai"] as const
export type ProjectStatus = (typeof PROJECT_STATUS)[number]

export interface Project {
  id: string
  kode: string
  nama: string
  klienId: string
  status: ProjectStatus
  progres: number
  anggaran: number
  terpakai: number
  mulai: string
  tenggat: string
  /** id pengguna yang tergabung */
  tim: string[]
}

/* ─── Produk & pesanan ──────────────────────────────────────────────────── */

export interface Product {
  id: string
  sku: string
  nama: string
  kategori: string
  harga: number
}

export const ORDER_STATUS = ["Draft", "Diproses", "Dikirim", "Selesai", "Dibatalkan"] as const
export type OrderStatus = (typeof ORDER_STATUS)[number]

export const PAYMENT_STATUS = ["Lunas", "Sebagian", "Belum Dibayar"] as const
export type PaymentStatus = (typeof PAYMENT_STATUS)[number]

export interface OrderItem {
  produkId: string
  qty: number
  /** diskon 0–1 */
  diskon?: number
}

export interface Order {
  id: string
  nomor: string
  klienId: string
  tanggal: string
  jatuhTempo: string
  status: OrderStatus
  pembayaran: PaymentStatus
  items: OrderItem[]
  catatan?: string
}

/** Pajak pertambahan nilai yang dipakai di seluruh perhitungan pesanan. */
export const PPN = 0.11

/* ─── Kolaborasi ────────────────────────────────────────────────────────── */

export const EVENT_TONES = ["primary", "success", "warning", "danger"] as const
export type EventTone = (typeof EVENT_TONES)[number]

export interface CalendarEvent {
  id: string
  judul: string
  /** YYYY-MM-DD */
  tanggal: string
  jam?: string
  tone: EventTone
}

export interface ChatMessage {
  id: string
  dari: string
  teks: string
  jam: string
  saya?: boolean
}

export interface ChatThread {
  id: string
  userId: string
  pesan: ChatMessage[]
  belumDibaca: number
}

export interface AppNotification {
  id: string
  judul: string
  isi: string
  waktu: string
  jenis: "info" | "success" | "warning" | "danger"
  dibaca?: boolean
}
