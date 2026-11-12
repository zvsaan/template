import type { LucideIcon } from "lucide-react"
import { Keyboard, LayoutDashboard, ShieldCheck } from "lucide-react"

/** Satu sumber identitas aplikasi. Ganti nilai di sini saat template dipakai
 *  untuk proyek baru — AppLogo, Sidebar, Header, footer, dan halaman login
 *  mengikuti otomatis. */
export const APP_CONFIG = {
  name: "Zenith",
  tagline: "Admin Dashboard",
  subTagline: "Template produktif by 7Smarts",
  /** Kalimat promosi di halaman login (sisi kanan, desktop). */
  authDescription: "Kelola data, tim, dan pekerjaan harian dalam satu aplikasi yang cepat.",
  authFeatures: [
    { icon: LayoutDashboard as LucideIcon, title: "Dashboard Siap Pakai", desc: "Statistik & grafik real-time" },
    { icon: Keyboard as LucideIcon, title: "Serba Pintasan", desc: "Ctrl+N, / dan ⌘K di semua halaman" },
    { icon: ShieldCheck as LucideIcon, title: "Menu Berbasis Izin", desc: "Role & akses terkontrol" },
  ],
} as const

/** Identitas perusahaan untuk kop dokumen (invoice, cetak). */
export const COMPANY = {
  legalName: "PT Zenith Digital Nusantara",
  businessLine: "Software & Digital Solutions",
  address: "Jl. Jend. Sudirman Kav. 21, Jakarta Selatan 12920",
  phone: "+62 21 5000 7777",
  email: "hello@zenith.id",
  website: "www.zenith.id",
} as const

/** Pengguna demo di header. Template ini tanpa backend; saat API siap,
 *  ganti dengan data sesi dari server. */
export const DEMO_USER = {
  name: "Dimas Pratama",
  email: "dimas@zenith.id",
  role: "Super Admin",
  isSuperAdmin: true,
  permissions: [] as string[],
}
