import Link from "next/link"

import { Button } from "@/components/ui"

export default function NotFoundDemoPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas p-6 text-center dot-grid">
      <p className="text-[120px] font-bold leading-none tracking-tight text-primary-500/20 sm:text-[180px]">404</p>
      <h1 className="-mt-4 text-2xl font-bold sm:text-3xl">Halaman tidak ditemukan</h1>
      <p className="mt-2 max-w-md text-sm text-fg-3">
        Sepertinya halaman yang kamu cari sudah dipindahkan atau tidak pernah ada.
      </p>
      <Link href="/dashboard" className="mt-6">
        <Button size="lg">Kembali ke Dashboard</Button>
      </Link>
      <p className="mt-10 text-xs text-fg-3">© 2026 Nautica by 7Smarts</p>
    </div>
  )
}
