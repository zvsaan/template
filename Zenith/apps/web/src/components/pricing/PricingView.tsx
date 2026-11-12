"use client"

import { useState } from "react"
import { Check, Tag } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { Accordion, Button, useToast } from "@/components/ui"
import { rupiah } from "@/lib/format"
import type { listPlans } from "@/services/collaboration"

type Plan = Awaited<ReturnType<typeof listPlans>>[number]

const FAQ = [
  { id: "1", title: "Bisa ganti paket kapan saja?", content: "Bisa. Selisih biaya dihitung proporsional di tagihan berikutnya." },
  { id: "2", title: "Apakah ada masa uji coba?", content: "Paket Pro dan Enterprise bisa dicoba gratis selama 14 hari." },
  { id: "3", title: "Metode pembayaran apa saja?", content: "Transfer bank, kartu kredit, dan e-wallet." },
]

export function PricingView({ plans }: { plans: Plan[] }) {
  const toast = useToast()
  const [tahunan, setTahunan] = useState(false)

  return (
    <div className="space-y-8">
      <ListHeader icon={Tag} title="Harga" description="Pilih paket yang sesuai kebutuhan tim." breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Halaman" }, { label: "Harga" }]} />

      <div className="text-center">
        <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-fg">Paket sederhana, tanpa biaya tersembunyi</h2>
        <div className="mt-5 inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-line dark:bg-surface">
          {[["Bulanan", false], ["Tahunan · hemat 2 bulan", true]].map(([label, nilai]) => (
            <button
              key={String(label)}
              onClick={() => setTahunan(nilai as boolean)}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${tahunan === nilai ? "bg-blue-600 text-white" : "text-slate-500 hover:text-slate-800"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.id}
            className={`relative flex flex-col rounded-2xl border bg-white/90 p-6 shadow-2xs dark:bg-surface ${p.populer ? "border-blue-600 ring-4 ring-blue-600/10" : "border-slate-200/80 dark:border-line"}`}
          >
            {p.populer && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold text-white">Paling populer</span>}
            <h3 className="text-lg font-bold text-slate-900 dark:text-fg">{p.nama}</h3>
            <p className="mt-1 text-xs text-slate-500">{p.deskripsi}</p>
            <p className="mt-5">
              <span className="text-3xl font-black text-slate-900 dark:text-fg">{(tahunan ? p.tahunan : p.bulanan) ? rupiah(tahunan ? p.tahunan : p.bulanan) : "Gratis"}</span>
              {p.bulanan > 0 && <span className="text-sm text-slate-500">/{tahunan ? "tahun" : "bulan"}</span>}
            </p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {p.fitur.map((f) => (
                <li key={f} className="flex items-center gap-2 text-slate-600 dark:text-fg-secondary">
                  <Check className="h-4 w-4 text-emerald-500" /> {f}
                </li>
              ))}
            </ul>
            <Button className="mt-6" variant={p.populer ? "primary" : "outline"} fullWidth onClick={() => toast.success(`Paket ${p.nama} dipilih (demo)`)}>
              {p.bulanan ? "Pilih Paket" : "Mulai Gratis"}
            </Button>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-3xl">
        <h3 className="mb-4 text-center text-lg font-bold text-slate-900 dark:text-fg">Pertanyaan Umum</h3>
        <Accordion items={FAQ} />
      </div>
    </div>
  )
}
