import { File } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { Panel } from "@/components/common/Panel"

export const metadata = { title: "Halaman Kosong" }

/** Titik awal halaman baru: salin folder ini, ganti judul, daftarkan di lib/nav-config.ts. */
export default function KosongPage() {
  return (
    <div className="space-y-5">
      <ListHeader icon={File} title="Halaman Kosong" description="Titik awal untuk halaman baru." breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Halaman Kosong" }]} />
      <Panel className="flex min-h-[50vh] items-center justify-center text-center">
        <div className="max-w-md">
          <h2 className="text-lg font-bold text-slate-900 dark:text-fg">Mulai dari sini</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-fg-muted">
            Salin folder <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">app/(app)/kosong</code>, ganti isinya, lalu daftarkan alamatnya di{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">lib/nav-config.ts</code>.
          </p>
        </div>
      </Panel>
    </div>
  )
}
