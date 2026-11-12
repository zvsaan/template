"use client"

import { useState } from "react"
import { Filter, Plus } from "lucide-react"

import { AppShell } from "@/components/layout"
import { initialBoard } from "@/data/kanban"
import {
  AvatarGroup,
  Button,
  Input,
  KanbanBoard,
  Modal,
  Select,
  Textarea,
  useToast,
  type KanbanCard,
} from "@/components/ui"

export default function KanbanPage() {
  const t = useToast()
  const [cols, setCols] = useState(initialBoard)
  const [addTo, setAddTo] = useState<string | null>(null)
  const [detail, setDetail] = useState<KanbanCard | null>(null)
  const [form, setForm] = useState({ title: "", description: "", priority: "medium" })

  const add = () => {
    if (!form.title || !addTo) return
    setCols((c) =>
      c.map((col) =>
        col.id === addTo
          ? {
              ...col,
              cards: [
                ...col.cards,
                {
                  id: String(Date.now()),
                  title: form.title,
                  description: form.description,
                  priority: form.priority as KanbanCard["priority"],
                  assignees: ["Dominica Selina"],
                },
              ],
            }
          : col,
      ),
    )
    setAddTo(null)
    setForm({ title: "", description: "", priority: "medium" })
    t.success("Kartu ditambahkan")
  }

  return (
    <AppShell
      title="Kanban"
      crumbs={[{ label: "Proyek" }, { label: "Kanban" }]}
      actions={
        <div className="flex items-center gap-2">
          <AvatarGroup
            people={["Ayu", "Bima", "Citra", "Dewi", "Eko", "Fajar"].map((n) => ({ name: n }))}
            max={4}
            size="sm"
          />
          <Button variant="outline" leftIcon={<Filter className="size-4" />}>
            Filter
          </Button>
          <Button leftIcon={<Plus className="size-4" />} onClick={() => setAddTo("todo")}>
            Tugas baru
          </Button>
        </div>
      }
    >
      <p className="mb-4 text-sm text-fg-3">Seret kartu antar kolom untuk mengubah status.</p>
      <KanbanBoard
        columns={cols}
        onChange={(c) => {
          setCols(c)
        }}
        onAdd={setAddTo}
        onCardClick={setDetail}
      />

      <Modal
        open={!!addTo}
        onClose={() => setAddTo(null)}
        title="Tugas baru"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAddTo(null)}>
              Batal
            </Button>
            <Button onClick={add}>Tambah</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input
            label="Judul"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <Textarea
            label="Deskripsi"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
          />
          <Select
            label="Prioritas"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            options={[
              { value: "low", label: "Rendah" },
              { value: "medium", label: "Sedang" },
              { value: "high", label: "Tinggi" },
            ]}
          />
        </div>
      </Modal>
      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.title} description={detail?.tag?.label}>
        <p className="text-sm text-fg-2">{detail?.description ?? "Tidak ada deskripsi."}</p>
        {detail?.assignees && (
          <div className="mt-4">
            <p className="mb-1 text-xs font-semibold text-fg-3">Ditugaskan ke</p>
            <AvatarGroup people={detail.assignees.map((n) => ({ name: n }))} size="sm" />
          </div>
        )}
      </Modal>
    </AppShell>
  )
}
