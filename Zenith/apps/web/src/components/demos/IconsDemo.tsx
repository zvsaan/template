"use client"

import { useState } from "react"
import * as Ikon from "lucide-react"

import { Panel } from "@/components/common/Panel"
import { useToast } from "@/components/ui"

const NAMA = [
  "LayoutDashboard", "Users", "UserPlus", "ShoppingBag", "ShoppingCart", "Wallet", "CreditCard", "Receipt", "FileText", "FolderKanban",
  "CalendarDays", "Clock", "Bell", "Mail", "MessageSquare", "Phone", "Search", "Settings", "ShieldCheck", "KeyRound",
  "Plus", "Pencil", "Trash2", "Save", "Download", "Upload", "Printer", "Share2", "Copy", "Check",
  "X", "ChevronRight", "ArrowRight", "ArrowUpRight", "RefreshCw", "Filter", "SlidersHorizontal", "Eye", "EyeOff", "Lock",
  "Home", "Building2", "MapPin", "Globe", "Truck", "Package", "Boxes", "BarChart3", "LineChart", "PieChart",
] as const

export function IconsDemo() {
  const toast = useToast()
  const [cari, setCari] = useState("")
  const daftar = NAMA.filter((n) => n.toLowerCase().includes(cari.toLowerCase()))

  return (
    <Panel>
      <input
        value={cari}
        onChange={(e) => setCari(e.target.value)}
        placeholder="Cari ikon..."
        className="mb-4 h-9 w-full max-w-sm rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 dark:border-line dark:bg-surface"
      />
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-8 xl:grid-cols-10">
        {daftar.map((n) => {
          const C = Ikon[n] as Ikon.LucideIcon
          return (
            <button
              key={n}
              onClick={() => {
                navigator.clipboard?.writeText(`<${n} />`)
                toast.success(`<${n} /> disalin`)
              }}
              className="flex flex-col items-center gap-2 rounded-xl border border-slate-100 p-3 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-line dark:text-fg-secondary"
            >
              <C className="h-5 w-5" />
              <span className="w-full truncate text-center text-[10px]">{n}</span>
            </button>
          )
        })}
      </div>
    </Panel>
  )
}
