import type { LucideIcon } from "lucide-react"
import {
  BarChart3, CalendarDays, FileText, FolderKanban, KeyRound, LayoutDashboard, LayoutTemplate, LineChart,
  MessageSquare, Palette, ShieldCheck, ShoppingBag, SquareStack, Table2, TriangleAlert, UserCog, Users,
} from "lucide-react"

export interface NavItem {
  label: string
  href?: string
  icon?: LucideIcon
  /** Tampil di bilah bawah versi ponsel. */
  bottomBar?: boolean
  children?: NavItem[]
  /** Izin yang harus dimiliki agar menu tampil. Item tanpa izin selalu tampil;
   *  item bercabang tampil bila salah satu anaknya boleh. */
  permission?: string
  /** Alamat lain yang tetap membuat menu ini menyala. */
  aktifJuga?: string[]
}
export interface NavGroup { group?: string; items: NavItem[] }

const child = (label: string, href: string, extra: Partial<NavItem> = {}): NavItem => ({ label, href, ...extra })

/** Dashboard berdiri sendiri karena tampil di kedua mode sidebar. */
export const DASHBOARD_ITEM: NavItem = { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, bottomBar: true }

/** Item yang digambar persis setelah Dashboard, di kedua mode sidebar. */
export const TOP_EXTRA_ITEMS: NavItem[] = [
  { label: "Analytics", href: "/dashboard/analytics", icon: LineChart },
]

/* ─── Tab halaman ───────────────────────────────────────────────────────── */

export interface TabHalaman {
  label: string
  href: string
  permission?: string
  /** Belum dibangun: digambar abu-abu bertanda "Segera" dan tidak bisa diklik. */
  segera?: boolean
}

export interface GrupTab {
  /** `href` menu pemilik grup. Tab pertama selalu halaman itu sendiri. */
  induk: string
  tabs: TabHalaman[]
  /** Alamat lain yang dihitung "di dalam" grup (halaman tambah/detail). */
  terkait?: string[]
}

/** Halaman yang punya TAB di bagian atas. Tiap tab adalah alamat sendiri —
 *  tetap bisa di-bookmark — dan tab bar digambar sekali di AppLayout. */
export const GRUP_TAB: GrupTab[] = [
  {
    induk: "/pesanan",
    tabs: [
      { label: "Pesanan", href: "/pesanan", permission: "pesanan.lihat" },
      { label: "Invoice", href: "/pesanan/invoice", permission: "pesanan.lihat" },
      { label: "Pengembalian", href: "/pesanan/retur", segera: true },
    ],
    terkait: ["/pesanan/tambah"],
  },
  {
    induk: "/pengaturan/pengguna",
    tabs: [
      { label: "Pengguna", href: "/pengaturan/pengguna", permission: "pengguna.lihat" },
      { label: "Hak Akses", href: "/pengaturan/hak-akses", permission: "pengguna.lihat" },
    ],
  },
]

/* ─── Menu ─────────────────────────────────────────────────────────────── */

export const OPERATIONAL_NAV: NavGroup[] = [
  { group: "Aplikasi", items: [
    { label: "Proyek", href: "/proyek", icon: FolderKanban, permission: "proyek.lihat" },
    { label: "Klien", href: "/klien", icon: Users, permission: "klien.lihat" },
    { label: "Pesanan", href: "/pesanan", icon: ShoppingBag, permission: "pesanan.lihat", bottomBar: true },
    { label: "Kalender", href: "/kalender", icon: CalendarDays, bottomBar: true },
    { label: "Chat", href: "/chat", icon: MessageSquare },
  ] },
  { group: "Halaman", items: [
    { label: "Halaman", icon: LayoutTemplate, children: [
      child("Profil", "/profil"),
      child("Harga", "/harga"),
      child("Halaman Kosong", "/kosong"),
    ] },
    { label: "Autentikasi", icon: KeyRound, children: [
      child("Masuk", "/login"),
      child("Lupa Password", "/forgot-password"),
      child("Reset Password", "/reset-password"),
      child("Verifikasi OTP", "/otp"),
      child("Lock Screen", "/lock-screen"),
    ] },
    { label: "Error", icon: TriangleAlert, children: [
      child("403 Akses Ditolak", "/error-403"),
      child("404 Tidak Ditemukan", "/error-404"),
      child("500 Server Error", "/error-500"),
      child("Maintenance", "/maintenance"),
      child("Offline", "/offline"),
    ] },
  ] },
  { group: "Komponen", items: [
    { label: "Form", icon: FileText, children: [
      child("Layout Form", "/form/layout"),
      child("Input Dasar", "/form/input"),
      child("Input Lanjutan", "/form/lanjutan"),
      child("Validasi", "/form/validasi"),
      child("Editor", "/form/editor"),
    ] },
    { label: "Tabel", icon: Table2, children: [
      child("Tabel Dasar", "/tabel/dasar"),
      child("Data Table", "/tabel/data"),
    ] },
    { label: "UI Elements", icon: SquareStack, children: [
      child("Alerts", "/ui/alerts"),
      child("Buttons", "/ui/buttons"),
      child("Cards", "/ui/cards"),
      child("Modals", "/ui/modals"),
      child("Tabs", "/ui/tabs"),
      child("Typography", "/ui/typography"),
      child("Skeleton", "/ui/skeleton"),
      child("Notifikasi", "/ui/notifikasi"),
      child("Ikon", "/ui/ikon"),
    ] },
    { label: "Grafik", href: "/grafik", icon: BarChart3 },
  ] },
]

export const SETTINGS_NAV: NavGroup[] = [
  { group: "Pengaturan", items: [
    { label: "Umum", href: "/pengaturan", icon: Palette, permission: "pengaturan.lihat" },
    { label: "Pengguna & Akses", href: "/pengaturan/pengguna", icon: UserCog, permission: "pengguna.lihat" },
    { label: "Keamanan", href: "/pengaturan/keamanan", icon: ShieldCheck, permission: "pengaturan.lihat" },
  ] },
]

/** Alamat di luar menu yang tetap dihitung mode Pengaturan. */
export const SETTINGS_PREFIXES = ["/pengaturan"]

/** Item bercabang hilang bila seluruh anaknya tersaring; grup kosong dibuang. */
export function saringNav(groups: NavGroup[], boleh: (permission?: string) => boolean): NavGroup[] {
  const saringItem = (items: NavItem[]): NavItem[] =>
    items.flatMap((item) => {
      if (item.children) {
        const anak = saringItem(item.children)
        return anak.length ? [{ ...item, children: anak }] : []
      }
      return boleh(item.permission) ? [item] : []
    })

  return groups
    .map((group) => ({ ...group, items: saringItem(group.items) }))
    .filter((group) => group.items.length > 0)
}

/* ─── Aktif & mode ─────────────────────────────────────────────────────── */

const tanpaQuery = (href: string) => href.split("?")[0]
const cocok = (pathname: string, awalan: string) => pathname === awalan || pathname.startsWith(`${awalan}/`)

/** Seluruh alamat yang membuat satu item menu menyala: alamatnya sendiri,
 *  `aktifJuga`-nya, dan tab-tab milik grupnya. */
function alamatItem(item: NavItem): string[] {
  if (!item.href) return []
  const grup = GRUP_TAB.find(g => g.induk === item.href)
  return [
    tanpaQuery(item.href),
    ...(item.aktifJuga ?? []),
    ...(grup?.tabs.filter(t => !t.segera).map(t => tanpaQuery(t.href)) ?? []),
    ...(grup?.terkait ?? []),
  ]
}

/** Apakah item menu ini sedang dibuka — termasuk bila yang dibuka salah satu
 *  tabnya. Dipakai Sidebar, MobileNavDrawer, dan HorizontalMenu. */
export function itemAktif(pathname: string, item: NavItem): boolean {
  // Dashboard hanya menyala di alamatnya persis — /dashboard/analytics punya menunya sendiri.
  if (item.href === "/dashboard") return pathname === "/" || pathname === "/dashboard"
  return alamatItem(item).some(a => cocok(pathname, a))
}

export function anakAktif(pathname: string, item: NavItem): boolean {
  return item.children?.some(anak => itemAktif(pathname, anak)) ?? false
}

type Mode = "operational" | "settings"

/** Pemetaan alamat → mode, disusun sekali dari menu di atas. Diurutkan dari
 *  awalan terpanjang supaya alamat yang lebih spesifik menang. */
const PETA_MODE: { awalan: string; mode: Mode }[] = (() => {
  const hasil: { awalan: string; mode: Mode }[] = []
  const kumpulkan = (items: NavItem[], mode: Mode) => {
    for (const item of items) {
      for (const awalan of alamatItem(item)) hasil.push({ awalan, mode })
      if (item.children) kumpulkan(item.children, mode)
    }
  }
  for (const g of OPERATIONAL_NAV) kumpulkan(g.items, "operational")
  for (const g of SETTINGS_NAV) kumpulkan(g.items, "settings")
  return hasil.sort((a, b) => b.awalan.length - a.awalan.length)
})()

/** Mode sidebar untuk sebuah alamat — dibaca dari susunan menu. Alamat yang
 *  tidak tercantum di menu mana pun jatuh ke SETTINGS_PREFIXES. */
export function modeUntuk(pathname: string): Mode {
  const temu = PETA_MODE.find(p => cocok(pathname, p.awalan))
  if (temu) return temu.mode
  return SETTINGS_PREFIXES.some(prefix => pathname.startsWith(prefix)) ? "settings" : "operational"
}

/** Grup tab yang digambar di atas halaman ini, beserta tab yang aktif.
 *  Halaman `terkait` (tambah/detail) tidak mendapat tab bar. Tab aktif dipilih
 *  dari kecocokan alamat terpanjang. */
export function grupTabUntuk(pathname: string): { grup: GrupTab; aktif: TabHalaman } | null {
  let terbaik: { grup: GrupTab; aktif: TabHalaman } | null = null
  let panjang = -1
  for (const grup of GRUP_TAB) {
    for (const tab of grup.tabs) {
      if (tab.segera) continue
      const alamat = tanpaQuery(tab.href)
      // Tab induk hanya aktif di alamatnya persis, supaya halaman tambah/detail
      // di bawahnya tidak ikut memunculkan tab bar.
      const kena = alamat === grup.induk ? pathname === alamat : cocok(pathname, alamat)
      if (kena && alamat.length > panjang) {
        terbaik = { grup, aktif: tab }
        panjang = alamat.length
      }
    }
  }
  return terbaik
}
