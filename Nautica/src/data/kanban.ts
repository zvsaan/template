import type { KanbanColumn } from "@/components/ui"

export const initialBoard: KanbanColumn[] = [
  {
    id: "todo",
    title: "To Do",
    tone: "neutral",
    cards: [
      {
        id: "1",
        title: "Riset kompetitor",
        description: "Bandingkan 5 dashboard populer",
        tag: { label: "Riset", tone: "info" },
        assignees: ["Ayu Lestari"],
        due: "3 Okt",
        priority: "medium",
      },
      {
        id: "2",
        title: "Wireframe halaman invoice",
        tag: { label: "Desain", tone: "violet" },
        assignees: ["Citra Dewi", "Bima Sakti"],
        due: "5 Okt",
        priority: "high",
      },
      {
        id: "3",
        title: "Tulis dokumentasi komponen",
        tag: { label: "Docs", tone: "neutral" },
        assignees: ["Eko Prasetyo"],
        priority: "low",
      },
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    tone: "primary",
    cards: [
      {
        id: "4",
        title: "Implementasi DataTable mobile",
        description: "Mode kartu di layar sempit",
        tag: { label: "Frontend", tone: "primary" },
        assignees: ["Bima Sakti"],
        due: "2 Okt",
        priority: "high",
      },
      {
        id: "5",
        title: "Integrasi API notifikasi",
        tag: { label: "Backend", tone: "accent" },
        assignees: ["Dewi Anggraini", "Fajar Nugraha", "Gita Savitri", "Hadi Wijaya"],
        due: "4 Okt",
        priority: "medium",
      },
    ],
  },
  {
    id: "review",
    title: "Review",
    tone: "warning",
    cards: [
      {
        id: "6",
        title: "Audit aksesibilitas modal",
        tag: { label: "QA", tone: "warning" },
        assignees: ["Kiki Amalia"],
        priority: "medium",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    tone: "success",
    cards: [
      {
        id: "7",
        title: "Setup proyek & token desain",
        tag: { label: "Setup", tone: "success" },
        assignees: ["Dominica Selina"],
        due: "28 Sep",
      },
      {
        id: "8",
        title: "Sidebar persisten + ⌘K",
        tag: { label: "Frontend", tone: "primary" },
        assignees: ["Bima Sakti"],
      },
    ],
  },
]
