import type { LucideIcon } from "lucide-react"
import {
  BarChart3,
  Bell,
  Boxes,
  Calendar,
  FileText,
  KanbanSquare,
  LayoutDashboard,
  LayoutGrid,
  Lock,
  Mail,
  MessageSquare,
  PieChart,
  Receipt,
  Settings,
  Table2,
  UserCircle2,
} from "lucide-react"

export interface NavChild {
  label: string
  href: string
  badge?: "new" | "pro"
}
export interface NavItem {
  label: string
  href?: string
  icon: LucideIcon
  badge?: "new" | "pro"
  children?: NavChild[]
}
export interface NavGroup {
  title: string
  items: NavItem[]
}

/** Menu sidebar — struktur ala template admin pada umumnya. */
export const NAV: NavGroup[] = [
  {
    title: "Menu",
    items: [
      {
        label: "Dashboard",
        icon: LayoutDashboard,
        children: [
          { label: "Ecommerce", href: "/dashboard" },
          { label: "Analytics", href: "/dashboard/analytics" },
        ],
      },
      { label: "Kalender", href: "/calendar", icon: Calendar },
      { label: "Kanban", href: "/kanban", icon: KanbanSquare, badge: "new" },
      { label: "Invoice", href: "/invoice", icon: Receipt },
      { label: "Profil Pengguna", href: "/profile", icon: UserCircle2 },
      {
        label: "Form",
        icon: FileText,
        children: [
          { label: "Elemen Form", href: "/forms/elements" },
          { label: "Layout Form", href: "/forms/layout" },
        ],
      },
      {
        label: "Tabel",
        icon: Table2,
        children: [
          { label: "Tabel Dasar", href: "/tables/basic" },
          { label: "Data Table", href: "/tables/data" },
        ],
      },
      {
        label: "Halaman",
        icon: LayoutGrid,
        children: [
          { label: "Halaman Kosong", href: "/pages/blank" },
          { label: "Harga", href: "/pages/pricing" },
          { label: "FAQ", href: "/faq" },
          { label: "404", href: "/pages/404" },
          { label: "Maintenance", href: "/pages/maintenance" },
          { label: "Coming Soon", href: "/pages/coming-soon" },
        ],
      },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Chat", href: "/chat", icon: MessageSquare },
      { label: "Email", href: "/email", icon: Mail },
      { label: "Notifikasi", href: "/notifications", icon: Bell },
      { label: "Pengaturan", href: "/settings", icon: Settings },
    ],
  },
  {
    title: "Others",
    items: [
      {
        label: "Chart",
        icon: PieChart,
        children: [
          { label: "Line Chart", href: "/charts/line" },
          { label: "Bar Chart", href: "/charts/bar" },
          { label: "Donut & Gauge", href: "/charts/donut" },
          { label: "Radar & Heatmap", href: "/charts/radar" },
        ],
      },
      {
        label: "UI Elements",
        icon: Boxes,
        children: [
          { label: "Alerts", href: "/ui/alerts" },
          { label: "Avatars", href: "/ui/avatars" },
          { label: "Badges", href: "/ui/badges" },
          { label: "Breadcrumb", href: "/ui/breadcrumb" },
          { label: "Buttons", href: "/ui/buttons" },
          { label: "Button Group", href: "/ui/button-group" },
          { label: "Cards", href: "/ui/cards" },
          { label: "Carousel", href: "/ui/carousel" },
          { label: "Dropdowns", href: "/ui/dropdowns" },
          { label: "Modals", href: "/ui/modals" },
          { label: "Notifications", href: "/ui/notifications" },
          { label: "Pagination", href: "/ui/pagination" },
          { label: "Popovers", href: "/ui/popovers" },
          { label: "Progress", href: "/ui/progress" },
          { label: "Spinners", href: "/ui/spinners" },
          { label: "Tabs", href: "/ui/tabs" },
          { label: "Tooltips", href: "/ui/tooltips" },
          { label: "Accordion", href: "/ui/accordion" },
          { label: "Stepper", href: "/ui/stepper" },
          { label: "Rating", href: "/ui/rating" },
          { label: "Slider", href: "/ui/slider" },
          { label: "Timeline", href: "/ui/timeline" },
          { label: "Typography", href: "/ui/typography" },
          { label: "Data Table", href: "/ui/data-table" },
          { label: "OTP Input", href: "/ui/otp" },
          { label: "Color Picker", href: "/ui/color-picker" },
          { label: "Rich Text", href: "/ui/rich-text" },
          { label: "Kanban", href: "/ui/kanban" },
        ],
      },
      {
        label: "Autentikasi",
        icon: Lock,
        children: [
          { label: "Masuk", href: "/auth/signin" },
          { label: "Daftar", href: "/auth/signup" },
          { label: "Lupa Password", href: "/auth/forgot" },
        ],
      },
      { label: "Statistik", href: "/dashboard/analytics", icon: BarChart3 },
    ],
  },
]

export const APP = { name: "Nautica", tagline: "Admin Dashboard" }
