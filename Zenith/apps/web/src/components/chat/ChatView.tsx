"use client"

import { useState } from "react"
import { MessageSquare, Paperclip, Phone, Search, Send, Video } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { Avatar, Badge, Button } from "@/components/ui"
import type { ThreadRow } from "@/services/collaboration"

export function ChatView({ threads: awal }: { threads: ThreadRow[] }) {
  const [threads, setThreads] = useState(awal)
  const [aktifId, setAktifId] = useState(awal[0]?.id)
  const [cari, setCari] = useState("")
  const [teks, setTeks] = useState("")
  const aktif = threads.find((t) => t.id === aktifId)!

  const kirim = () => {
    if (!teks.trim()) return
    setThreads((list) =>
      list.map((t) => (t.id === aktifId ? { ...t, pesan: [...t.pesan, { id: `m-${Date.now()}`, dari: "Saya", teks: teks.trim(), jam: "Baru", saya: true }] } : t)),
    )
    setTeks("")
  }

  const buka = (id: string) => {
    setAktifId(id)
    setThreads((list) => list.map((t) => (t.id === id ? { ...t, belumDibaca: 0 } : t)))
  }

  const tersaring = threads.filter((t) => t.user.nama.toLowerCase().includes(cari.toLowerCase()))

  return (
    <div className="space-y-5">
      <ListHeader icon={MessageSquare} title="Chat" description="Pesan antar anggota tim." breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Aplikasi" }, { label: "Chat" }]} />

      <div className="grid h-[calc(100dvh-16rem)] min-h-[520px] grid-cols-1 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-2xs dark:border-line dark:bg-surface md:grid-cols-[300px_1fr]">
        <aside className="hidden flex-col border-r border-slate-100 dark:border-line md:flex">
          <div className="border-b border-slate-100 p-3 dark:border-line">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={cari}
                onChange={(e) => setCari(e.target.value)}
                placeholder="Cari kontak..."
                className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-blue-500 dark:border-line dark:bg-surface"
              />
            </div>
          </div>
          <ul className="flex-1 overflow-y-auto">
            {tersaring.map((t) => {
              const terakhir = t.pesan[t.pesan.length - 1]
              return (
                <li key={t.id}>
                  <button
                    onClick={() => buka(t.id)}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${t.id === aktifId ? "bg-blue-50 dark:bg-blue-500/10" : "hover:bg-slate-50 dark:hover:bg-surface-hover"}`}
                  >
                    <Avatar name={t.user.nama} size="md" status={t.user.status === "Aktif" ? "online" : "offline"} />
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-fg">{t.user.nama}</p>
                        <span className="text-[10px] text-slate-400">{terakhir.jam}</span>
                      </div>
                      <p className="truncate text-xs text-slate-500 dark:text-fg-muted">{terakhir.teks}</p>
                    </div>
                    {t.belumDibaca > 0 && <Badge variant="primary" size="sm">{t.belumDibaca}</Badge>}
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>

        <section className="flex min-h-0 flex-col">
          <header className="flex items-center justify-between border-b border-slate-100 px-5 py-3 dark:border-line">
            <div className="flex items-center gap-3">
              <Avatar name={aktif.user.nama} size="md" status="online" />
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-fg">{aktif.user.nama}</p>
                <p className="text-[11px] text-emerald-600">Online</p>
              </div>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" aria-label="Telepon"><Phone className="h-4 w-4" /></Button>
              <Button variant="ghost" size="sm" aria-label="Video"><Video className="h-4 w-4" /></Button>
            </div>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/60 p-5 dark:bg-transparent">
            {aktif.pesan.map((m) => (
              <div key={m.id} className={`flex ${m.saya ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-2xs ${m.saya ? "rounded-br-md bg-blue-600 text-white" : "rounded-bl-md bg-white text-slate-800 dark:bg-surface-hover dark:text-fg"}`}>
                  <p>{m.teks}</p>
                  <p className={`mt-1 text-right text-[10px] ${m.saya ? "text-white/70" : "text-slate-400"}`}>{m.jam}</p>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              kirim()
            }}
            className="flex items-center gap-2 border-t border-slate-100 p-3 dark:border-line"
          >
            <Button type="button" variant="ghost" size="sm" aria-label="Lampiran"><Paperclip className="h-4 w-4" /></Button>
            <input
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
              placeholder="Tulis pesan, Enter untuk kirim..."
              className="h-10 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-500 dark:border-line dark:bg-surface"
            />
            <Button type="submit" size="sm" leftIcon={<Send className="h-4 w-4" />}>Kirim</Button>
          </form>
        </section>
      </div>
    </div>
  )
}
