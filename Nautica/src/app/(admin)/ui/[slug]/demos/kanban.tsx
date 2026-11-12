"use client"

import { useState } from "react"
import { ComponentCard, KanbanBoard, type KanbanColumn } from "@/components/ui"

export default function Kanbans() {
  const [cols, setCols] = useState<KanbanColumn[]>([
    {
      id: "a",
      title: "To Do",
      tone: "neutral",
      cards: [
        {
          id: "1",
          title: "Riset pengguna",
          tag: { label: "Riset", tone: "info" },
          assignees: ["Ayu"],
          priority: "medium",
        },
        {
          id: "2",
          title: "Wireframe",
          tag: { label: "Desain", tone: "violet" },
          assignees: ["Citra", "Bima"],
          priority: "high",
        },
      ],
    },
    {
      id: "b",
      title: "Progress",
      tone: "primary",
      cards: [{ id: "3", title: "Implementasi tabel", assignees: ["Bima"], due: "2 Okt" }],
    },
    {
      id: "c",
      title: "Done",
      tone: "success",
      cards: [{ id: "4", title: "Setup proyek", tag: { label: "Setup", tone: "success" } }],
    },
  ])
  return (
    <ComponentCard
      title="KanbanBoard"
      description="Seret kartu antar kolom / urutkan dalam kolom (HTML5 drag & drop)."
      code={`<KanbanBoard columns={cols} onChange={setCols} onAdd={(colId) => openModal(colId)} onCardClick={(card) => openDetail(card)} />`}
    >
      <KanbanBoard columns={cols} onChange={setCols} />
    </ComponentCard>
  )
}
