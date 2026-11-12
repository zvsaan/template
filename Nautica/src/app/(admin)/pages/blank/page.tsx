import { AppShell } from "@/components/layout"
import { Card } from "@/components/ui"

export default function BlankPage() {
  return (
    <AppShell title="Halaman Kosong" crumbs={[{ label: "Halaman" }, { label: "Kosong" }]}>
      <Card padding="lg" className="flex min-h-[60vh] flex-col items-center justify-center text-center dot-grid">
        <h2 className="text-2xl font-bold">Kartu Judul Di Sini</h2>
        <p className="mt-2 max-w-md text-sm text-fg-3">
          Mulai bangun halaman kamu dari sini. Bungkus konten dengan{" "}
          <code className="rounded bg-surface-2 px-1">AppShell</code> lalu isi dengan komponen dari{" "}
          <code className="rounded bg-surface-2 px-1">@/components/ui</code>.
        </p>
      </Card>
    </AppShell>
  )
}
