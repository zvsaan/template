"use client"

import { useMemo, useState } from "react"
import { CalendarDays, ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { EVENT_TONES, type CalendarEvent, type EventTone } from "@zenith/shared"

import { ListHeader } from "@/components/common/ListHeader"
import { Button, DatePicker, Input, KeyboardForm, Modal, RadioGroup, useToast } from "@/components/ui"
import { usePintasanTambah } from "@/components/ui/Daftar"
import { useHotkey } from "@/hooks/useHotkey"
import { DEMO_TODAY } from "@/data/collaboration"

const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]

const WARNA: Record<EventTone, string> = {
  primary: "bg-blue-50 text-blue-700 border-l-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
  success: "bg-emerald-50 text-emerald-700 border-l-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300",
  warning: "bg-amber-50 text-amber-700 border-l-amber-500 dark:bg-amber-500/15 dark:text-amber-300",
  danger: "bg-rose-50 text-rose-700 border-l-rose-500 dark:bg-rose-500/15 dark:text-rose-300",
}
const LABEL_TONE: Record<EventTone, string> = { primary: "Rapat", success: "Rilis", warning: "Review", danger: "Tenggat" }

const pad = (n: number) => String(n).padStart(2, "0")
const keyTanggal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const dariKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number)
  return new Date(y, m - 1, d)
}

/** Kalender bulanan. ← / → berpindah bulan, Ctrl+N menambah agenda. */
export function CalendarView({ events: awal }: { events: CalendarEvent[] }) {
  const toast = useToast()
  const [events, setEvents] = useState(awal)
  const [bulan, setBulan] = useState(() => {
    const d = dariKey(DEMO_TODAY)
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const [form, setForm] = useState<{ judul: string; tanggal: string; tone: EventTone } | null>(null)

  const geser = (n: number) => setBulan((b) => new Date(b.getFullYear(), b.getMonth() + n, 1))
  useHotkey({ key: "ArrowLeft" }, () => geser(-1), !form)
  useHotkey({ key: "ArrowRight" }, () => geser(1), !form)
  usePintasanTambah(() => setForm({ judul: "", tanggal: DEMO_TODAY, tone: "primary" }), !form)

  const sel = useMemo(() => {
    const mulai = new Date(bulan)
    mulai.setDate(1 - bulan.getDay())
    return Array.from({ length: 42 }, (_, i) => new Date(mulai.getFullYear(), mulai.getMonth(), mulai.getDate() + i))
  }, [bulan])

  const simpan = () => {
    if (!form?.judul.trim()) return toast.error("Judul agenda wajib diisi.")
    setEvents((list) => [...list, { ...form, id: `e-${list.length + 1}-${form.tanggal}` }])
    toast.success("Agenda ditambahkan")
    setForm(null)
  }

  return (
    <div className="space-y-5">
      <ListHeader
        icon={CalendarDays}
        title="Kalender"
        description="Agenda tim. ← / → untuk berpindah bulan."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Aplikasi" }, { label: "Kalender" }]}
        action={
          <Button size="sm" pintasan="Ctrl+N" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => setForm({ judul: "", tanggal: DEMO_TODAY, tone: "primary" })}>
            Agenda Baru
          </Button>
        }
      />

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-2xs dark:border-line dark:bg-surface">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-line">
          <div className="flex items-center gap-1.5">
            <Button variant="outline" size="sm" onClick={() => geser(-1)} aria-label="Bulan sebelumnya"><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="outline" size="sm" onClick={() => geser(1)} aria-label="Bulan berikutnya"><ChevronRight className="h-4 w-4" /></Button>
            <Button variant="ghost" size="sm" onClick={() => setBulan(new Date(dariKey(DEMO_TODAY).getFullYear(), dariKey(DEMO_TODAY).getMonth(), 1))}>Hari ini</Button>
          </div>
          <h2 className="text-base font-bold capitalize text-slate-900 dark:text-fg">
            {bulan.toLocaleDateString("id-ID", { month: "long", year: "numeric" })}
          </h2>
          <div className="hidden gap-3 text-[11px] font-semibold text-slate-500 md:flex">
            {EVENT_TONES.map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full border-l-4 ${WARNA[t]}`} />
                {LABEL_TONE[t]}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-175">
            <div className="grid grid-cols-7 border-b border-slate-100 dark:border-line">
              {HARI.map((h) => (
                <div key={h} className="py-2.5 text-center text-[11px] font-bold uppercase text-slate-400">{h}</div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {sel.map((d) => {
                const key = keyTanggal(d)
                const luar = d.getMonth() !== bulan.getMonth()
                return (
                  <button
                    type="button"
                    key={key}
                    onClick={() => setForm({ judul: "", tanggal: key, tone: "primary" })}
                    className={`min-h-28 border-b border-r border-slate-100 p-2 text-left align-top transition-colors hover:bg-slate-50 dark:border-line dark:hover:bg-surface-hover ${luar ? "bg-slate-50/50 dark:bg-white/[0.02]" : ""}`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                        key === DEMO_TODAY ? "bg-blue-600 text-white" : luar ? "text-slate-300 dark:text-fg-disabled" : "text-slate-700 dark:text-fg-secondary"
                      }`}
                    >
                      {d.getDate()}
                    </span>
                    <div className="mt-1 space-y-1">
                      {events
                        .filter((e) => e.tanggal === key)
                        .map((e) => (
                          <p key={e.id} className={`truncate rounded-md border-l-[3px] px-1.5 py-1 text-[11px] font-semibold ${WARNA[e.tone]}`}>
                            {e.jam && <span className="mr-1 opacity-70">{e.jam}</span>}
                            {e.judul}
                          </p>
                        ))}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={form !== null}
        onClose={() => setForm(null)}
        title="Agenda Baru"
        size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setForm(null)}>Batal</Button>
            <Button onClick={simpan}>Simpan</Button>
          </>
        }
      >
        {form && (
          <KeyboardForm onSubmit={simpan} className="space-y-4">
            <Input label="Judul" required autoFocus value={form.judul} onChange={(e) => setForm({ ...form, judul: e.target.value })} />
            <DatePicker label="Tanggal" value={form.tanggal} onValueChange={(tanggal) => setForm({ ...form, tanggal })} />
            <RadioGroup
              name="tone"
              label="Jenis"
              direction="row"
              value={form.tone}
              onChange={(v) => setForm({ ...form, tone: v as EventTone })}
              options={EVENT_TONES.map((t) => ({ value: t, label: LABEL_TONE[t] }))}
            />
          </KeyboardForm>
        )}
      </Modal>
    </div>
  )
}
