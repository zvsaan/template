import { AppLayout } from "@/components/layout/AppLayout"
import { DEMO_USER } from "@/lib/app-config"

/** Semua halaman di grup (app) memakai kerangka sidebar + header yang sama.
 *  Saat auth siap, ambil pengguna dari sesi server di sini. */
export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppLayout
      userName={DEMO_USER.name}
      userRole={DEMO_USER.role}
      permissions={DEMO_USER.permissions}
      isSuperAdmin={DEMO_USER.isSuperAdmin}
    >
      {children}
    </AppLayout>
  )
}
