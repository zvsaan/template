import Link from "next/link"
import { Wrench } from "lucide-react"

import { Button } from "@/components/ui"

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center dot-grid">
      <span className="mb-6 inline-flex size-24 items-center justify-center rounded-[28px] bg-brand-gradient text-white shadow-[0_24px_60px_-16px_rgb(59_108_255/0.8)]">
        <Wrench className="size-11" />
      </span>
      <h1 className="text-3xl font-extrabold sm:text-4xl">Sedang dalam pemeliharaan</h1>
      <p className="mt-3 max-w-md text-fg-2">
        Kami sedang meningkatkan sistem supaya lebih cepat dan stabil. Perkiraan selesai{" "}
        <b className="text-fg">pukul 03.00 WIB</b>.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/dashboard">
          <Button variant="outline">Coba lagi</Button>
        </Link>
        <Button>Status sistem</Button>
      </div>
      <p className="mt-10 text-xs text-fg-3">© 2026 Nautica by 7Smarts</p>
    </div>
  )
}
