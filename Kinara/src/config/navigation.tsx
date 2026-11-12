import {
  BarChart3,
  Calendar,
  CreditCard,
  FileText,
  KanbanSquare,
  KeyRound,
  LayoutDashboard,
  Layers,
  Package,
  Palette,
  ShoppingCart,
  SquareStack,
  Store,
  Table2,
  UserCircle,
  Users,
} from "lucide-react";
import type { SidebarGroup } from "@/components/ui/sidebar/Sidebar";

/**
 * Struktur menu sidebar. Tambah/ubah menu cukup di sini — pencarian di header
 * ikut membaca daftar yang sama.
 */
export const navigation: SidebarGroup[] = [
  {
    title: "MENU",
    items: [
      { label: "Dashboard", href: "/", icon: <LayoutDashboard className="h-5 w-5" /> },
      { label: "Point of Sale", href: "/pos", icon: <Store className="h-5 w-5" /> },
      {
        label: "Penjualan",
        icon: <ShoppingCart className="h-5 w-5" />,
        children: [
          { label: "Pesanan", href: "/orders" },
          { label: "Invoice", href: "/invoices" },
          { label: "Buat Invoice", href: "/invoices/create" },
          { label: "Transaksi", href: "/transactions" },
        ],
      },
      {
        label: "Produk",
        icon: <Package className="h-5 w-5" />,
        children: [
          { label: "Daftar Produk", href: "/products" },
          { label: "Tambah Produk", href: "/products/add" },
          { label: "Inventori", href: "/inventory" },
        ],
      },
      { label: "Pelanggan", href: "/customers", icon: <Users className="h-5 w-5" /> },
      { label: "Task Kanban", href: "/kanban", icon: <KanbanSquare className="h-5 w-5" /> },
      { label: "Kalender", href: "/calendar", icon: <Calendar className="h-5 w-5" /> },
    ],
  },
  {
    title: "AKUN",
    items: [
      { label: "Profil", href: "/profile", icon: <UserCircle className="h-5 w-5" /> },
      { label: "Billing", href: "/billing", icon: <CreditCard className="h-5 w-5" /> },
    ],
  },
  {
    title: "LAINNYA",
    items: [
      {
        label: "Formulir",
        icon: <FileText className="h-5 w-5" />,
        children: [
          { label: "Elemen Form", href: "/form-elements" },
          { label: "Form Wizard", href: "/form-wizard" },
        ],
      },
      {
        label: "Tabel",
        icon: <Table2 className="h-5 w-5" />,
        children: [
          { label: "Tabel Dasar", href: "/basic-tables" },
          { label: "Data Table", href: "/data-tables" },
        ],
      },
      {
        label: "Grafik",
        icon: <BarChart3 className="h-5 w-5" />,
        children: [
          { label: "Line Chart", href: "/line-chart" },
          { label: "Bar Chart", href: "/bar-chart" },
          { label: "Grafik Lainnya", href: "/other-charts" },
        ],
      },
      {
        label: "Elemen UI",
        icon: <SquareStack className="h-5 w-5" />,
        children: [
          { label: "Accordion", href: "/accordion" },
          { label: "Alerts", href: "/alerts" },
          { label: "Avatar", href: "/avatars" },
          { label: "Badge", href: "/badge" },
          { label: "Buttons", href: "/buttons" },
          { label: "Cards", href: "/cards" },
          { label: "Carousel", href: "/carousel" },
          { label: "Drawer", href: "/drawer" },
          { label: "Images", href: "/images" },
          { label: "Loading & Empty", href: "/feedback" },
          { label: "Modals", href: "/modals" },
          { label: "Notifikasi & Toast", href: "/notifications" },
          { label: "Pagination", href: "/pagination" },
          { label: "Progress", href: "/progress" },
          { label: "Tabs", href: "/tabs" },
          { label: "Timeline", href: "/timeline" },
          { label: "Tooltip", href: "/tooltip" },
          { label: "Videos", href: "/videos" },
        ],
      },
      {
        label: "Halaman",
        icon: <Layers className="h-5 w-5" />,
        children: [
          { label: "Halaman Kosong", href: "/blank" },
          { label: "Error 404", href: "/error-404" },
        ],
      },
      { label: "Design System", href: "/design-system", icon: <Palette className="h-5 w-5" /> },
      {
        label: "Autentikasi",
        icon: <KeyRound className="h-5 w-5" />,
        children: [
          { label: "Masuk", href: "/signin" },
          { label: "Daftar", href: "/signup" },
          { label: "Lupa Password", href: "/forgot-password" },
        ],
      },
    ],
  },
];

/** Daftar datar semua halaman (untuk pencarian di header). */
export const searchablePages = navigation.flatMap((group) =>
  group.items.flatMap((item) =>
    item.children
      ? item.children.filter((c) => c.href).map((c) => ({ label: c.label, href: c.href!, parent: item.label }))
      : item.href
        ? [{ label: item.label, href: item.href, parent: undefined as string | undefined }]
        : [],
  ),
);
