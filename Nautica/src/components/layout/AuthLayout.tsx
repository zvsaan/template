import Link from "next/link"

import { APP } from "@/lib/nav-config"

/** Layout halaman auth: form di kiri, panel brand biru di kanan. */
export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col p-6 sm:p-10">
        <Link href="/dashboard" className="text-sm text-fg-3 hover:text-fg">
          ← Kembali ke dashboard
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-fg-3">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative hidden items-center justify-center overflow-hidden bg-primary-900 lg:flex">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #465fff 0, transparent 40%), radial-gradient(circle at 80% 80%, #7592ff 0, transparent 40%)",
          }}
        />
        <div className="absolute inset-0 dot-grid opacity-20 [--line-strong:#7592ff]" />
        <div className="relative text-center text-white">
          <span className="mx-auto mb-5 inline-flex size-16 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
            <span className="text-3xl font-extrabold leading-none">N</span>
          </span>
          <p className="text-3xl font-bold">{APP.name}</p>
          <p className="mt-2 max-w-xs text-sm text-white/70">
            Template dashboard admin Next.js dengan komponen lengkap — by 7Smarts.
          </p>
        </div>
      </div>
    </div>
  )
}
