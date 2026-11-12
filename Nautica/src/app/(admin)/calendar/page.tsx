"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"

import { cn } from "@/lib/cn"
import { DAYS_SHORT, MONTHS, toIsoDate } from "@/lib/date"
import { seedEvents, type EventTone } from "@/data/events"
import { AppShell } from "@/components/layout"
import { Badge, Button, ButtonGroup, Card, DatePicker, Input, Modal, Select, Textarea } from "@/components/ui"

type Tone = EventTone
interface Ev {
  id: number
  date: string
  title: string
  tone: Tone
}
const toneCls: Record<Tone, string> = {
  primary:
    "bg-primary-50 text-primary-700 border-primary-200 dark:bg-primary-500/15 dark:text-primary-300 dark:border-primary-500/30",
  success: "bg-success-50 text-success-600 border-success-100 dark:bg-success-500/15",
  warning: "bg-warning-50 text-warning-600 border-warning-100 dark:bg-warning-500/15",
  danger: "bg-danger-50 text-danger-600 border-danger-100 dark:bg-danger-500/15",
}
const iso = toIsoDate

export default function CalendarPage() {
  const today = new Date()
  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [events, setEvents] = useState<Ev[]>(() =>
    seedEvents.map((e) => ({
      id: e.id,
      title: e.title,
      tone: e.tone,
      date: iso(new Date(today.getFullYear(), today.getMonth(), e.day)),
    })),
  )
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<{ title: string; date?: Date; tone: Tone }>({ title: "", tone: "primary" })

  const first = cursor.getDay()
  const days = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()
  const cells: (Date | null)[] = [
    ...Array(first).fill(null),
    ...Array.from({ length: days }, (_, i) => new Date(cursor.getFullYear(), cursor.getMonth(), i + 1)),
  ]
  while (cells.length % 7) cells.push(null)

  const save = () => {
    if (!form.title || !form.date) return
    setEvents((e) => [...e, { id: Date.now(), date: iso(form.date!), title: form.title, tone: form.tone }])
    setOpen(false)
    setForm({ title: "", tone: "primary" })
  }

  return (
    <AppShell
      title="Kalender"
      actions={
        <Button leftIcon={<Plus className="size-4" />} onClick={() => setOpen(true)}>
          Tambah Acara
        </Button>
      }
    >
      <Card padding="none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
          <div className="flex items-center gap-2">
            <ButtonGroup>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
                aria-label="Sebelumnya"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCursor(new Date(today.getFullYear(), today.getMonth(), 1))}
              >
                Hari ini
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
                aria-label="Berikutnya"
              >
                <ChevronRight className="size-4" />
              </Button>
            </ButtonGroup>
            <h2 className="ml-2 text-lg font-semibold">
              {MONTHS[cursor.getMonth()]} {cursor.getFullYear()}
            </h2>
          </div>
          <ButtonGroup>
            <Button size="sm">Bulan</Button>
            <Button size="sm" variant="outline">
              Minggu
            </Button>
            <Button size="sm" variant="outline">
              Hari
            </Button>
          </ButtonGroup>
        </div>
        <div className="grid grid-cols-7 border-b border-line bg-surface-2/50 text-center text-xs font-semibold uppercase text-fg-3">
          {DAYS_SHORT.map((d) => (
            <div key={d} className="py-2">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((d, i) => {
            const evs = d ? events.filter((e) => e.date === iso(d)) : []
            const isToday = d && iso(d) === iso(today)
            return (
              <div
                key={i}
                className={cn(
                  "min-h-[110px] border-b border-r border-line p-2 [&:nth-child(7n)]:border-r-0",
                  !d && "bg-surface-2/30",
                )}
              >
                {d && (
                  <span
                    className={cn(
                      "inline-flex size-7 items-center justify-center rounded-full text-sm font-medium",
                      isToday ? "bg-primary-500 text-white" : "text-fg-2",
                    )}
                  >
                    {d.getDate()}
                  </span>
                )}
                <div className="mt-1 flex flex-col gap-1">
                  {evs.map((e) => (
                    <span
                      key={e.id}
                      className={cn("truncate rounded-md border px-2 py-0.5 text-[11px] font-medium", toneCls[e.tone])}
                    >
                      {e.title}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Tambah acara"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Batal
            </Button>
            <Button onClick={save}>Simpan</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input
            label="Judul"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Nama acara"
            required
          />
          <DatePicker label="Tanggal" value={form.date} onChange={(d) => setForm({ ...form, date: d })} required />
          <Select
            label="Warna"
            value={form.tone}
            onChange={(e) => setForm({ ...form, tone: e.target.value as Tone })}
            options={[
              { value: "primary", label: "Biru" },
              { value: "success", label: "Hijau" },
              { value: "warning", label: "Kuning" },
              { value: "danger", label: "Merah" },
            ]}
          />
          <Textarea label="Catatan" rows={3} />
          <div className="flex gap-2">
            <Badge tone="primary" dot>
              Biru
            </Badge>
            <Badge tone="success" dot>
              Hijau
            </Badge>
            <Badge tone="warning" dot>
              Kuning
            </Badge>
            <Badge tone="danger" dot>
              Merah
            </Badge>
          </div>
        </div>
      </Modal>
    </AppShell>
  )
}
