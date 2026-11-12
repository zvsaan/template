"use client"

import { useEffect, useState } from "react"
import { Rocket } from "lucide-react"

import { Button, Input, useToast } from "@/components/ui"

const target = new Date(Date.now() + 12 * 86400000 + 5 * 3600000)

export default function ComingSoonPage() {
  const t = useToast()
  const [left, setLeft] = useState(0)
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, target.getTime() - Date.now()))
    tick()
    const i = setInterval(tick, 1000)
    return () => clearInterval(i)
  }, [])
  const d = Math.floor(left / 86400000),
    h = Math.floor((left / 3600000) % 24),
    m = Math.floor((left / 60000) % 60),
    s = Math.floor((left / 1000) % 60)
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <span className="mb-6 inline-flex size-20 items-center justify-center rounded-3xl bg-primary-50 text-primary-600 dark:bg-primary-500/15">
        <Rocket className="size-9" />
      </span>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-600">Segera hadir</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">
        Sesuatu yang <span className="text-brand-gradient">besar</span> sedang disiapkan
      </h1>
      <div className="mt-10 grid grid-cols-4 gap-3">
        {[
          [d, "Hari"],
          [h, "Jam"],
          [m, "Menit"],
          [s, "Detik"],
        ].map(([v, l]) => (
          <div key={l} className="card-base w-20 py-4 sm:w-24">
            <p className="text-3xl font-extrabold tabular-nums">{String(v).padStart(2, "0")}</p>
            <p className="text-[11px] font-semibold uppercase text-fg-3">{l}</p>
          </div>
        ))}
      </div>
      <form
        className="mt-10 flex w-full max-w-md gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          t.success("Terdaftar!", "Kami kabari saat rilis.")
        }}
      >
        <Input placeholder="Email kamu" type="email" className="flex-1" />
        <Button type="submit">Beri tahu saya</Button>
      </form>
    </div>
  )
}
