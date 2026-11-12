import { AdminShell } from "@/components/layout/AdminShell"

/** Layout persisten: sidebar & topbar dirender SEKALI dan tidak di-mount ulang saat pindah halaman
 *  (scroll sidebar, submenu terbuka, dan state lain tetap terjaga). */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>
}
