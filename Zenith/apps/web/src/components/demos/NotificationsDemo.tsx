"use client"

import { Bell } from "lucide-react"

import { Section } from "@/components/common/Panel"
import { Avatar, Badge, Button, StatusBadge, Tooltip, useToast } from "@/components/ui"

export function NotificationsDemo() {
  const toast = useToast()
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Toast" description="useToast() — muncul sementara di pojok layar.">
        <div className="flex flex-wrap gap-2">
          <Button variant="success" onClick={() => toast.success("Data berhasil disimpan")}>Sukses</Button>
          <Button variant="info" onClick={() => toast.info("Ada pembaruan sistem")}>Info</Button>
          <Button variant="warning" onClick={() => toast.warning("Kuota hampir habis")}>Peringatan</Button>
          <Button variant="danger" onClick={() => toast.error("Gagal menyimpan data")}>Galat</Button>
        </div>
      </Section>
      <Section title="Badge">
        <div className="flex flex-wrap gap-2">
          {(["primary", "secondary", "success", "warning", "danger", "info", "outline"] as const).map((v) => (
            <Badge key={v} variant={v} className="capitalize">{v}</Badge>
          ))}
          <Badge variant="success" dot>Dengan titik</Badge>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <StatusBadge type="paid" />
          <StatusBadge type="partial" />
          <StatusBadge type="unpaid" />
          <StatusBadge type="draft" />
          <StatusBadge type="posted" />
        </div>
      </Section>
      <Section title="Tooltip">
        <div className="flex flex-wrap gap-3">
          {(["top", "bottom", "left", "right"] as const).map((p) => (
            <Tooltip key={p} content={`Tooltip ${p}`} placement={p}>
              <Button variant="outline" size="sm" className="capitalize">{p}</Button>
            </Tooltip>
          ))}
        </div>
      </Section>
      <Section title="Avatar & Status">
        <div className="flex items-center gap-4">
          <Avatar name="Ayu Lestari" status="online" />
          <Avatar name="Bima Sakti" status="busy" />
          <Avatar name="Citra Dewi" status="away" />
          <Avatar name="Eko Prasetyo" status="offline" />
          <span className="relative">
            <Bell className="h-6 w-6 text-slate-500" />
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">3</span>
          </span>
        </div>
      </Section>
    </div>
  )
}
