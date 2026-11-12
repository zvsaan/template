"use client"

import { useState } from "react"
import { CalendarClock, CheckCircle2, FolderKanban, LayoutGrid, List, PauseCircle, Plus, Rocket } from "lucide-react"
import { PROJECT_STATUS, type ProjectStatus } from "@zenith/shared"

import { ListHeader } from "@/components/common/ListHeader"
import { Panel } from "@/components/common/Panel"
import { StatCard, StatGrid } from "@/components/common/StatCard"
import { Avatar, Badge, Button, FilterableTable, Tab, TabList, Tabs, useToast, type FilterableColumn } from "@/components/ui"
import { usePintasanTambah } from "@/components/ui/Daftar"
import { rupiah, rupiahRingkas, tanggal } from "@/lib/format"
import { VARIAN_PROYEK } from "@/lib/status"
import type { ProjectRow } from "@/services/projects"

const WARNA_BAR: Record<ProjectStatus, string> = {
  Perencanaan: "bg-slate-400",
  Berjalan: "bg-blue-600",
  Tertunda: "bg-amber-500",
  Selesai: "bg-emerald-500",
}

function ProjectCard({ p }: { p: ProjectRow }) {
  const persenAnggaran = Math.round((p.terpakai / p.anggaran) * 100)
  return (
    <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-line dark:bg-surface">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-400">{p.kode}</p>
          <h3 className="mt-0.5 truncate text-sm font-bold text-slate-900 dark:text-fg">{p.nama}</h3>
          <p className="truncate text-xs text-slate-500 dark:text-fg-muted">{p.klien.perusahaan}</p>
        </div>
        <Badge variant={VARIAN_PROYEK[p.status]} size="sm">{p.status}</Badge>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-600 dark:text-fg-secondary">
          <span>Progres</span>
          <span>{p.progres}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/5">
          <div className={`h-full rounded-full ${WARNA_BAR[p.status]}`} style={{ width: `${p.progres}%` }} />
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div>
          <dt className="text-slate-400">Anggaran</dt>
          <dd className="font-semibold text-slate-800 dark:text-fg">{rupiahRingkas(p.anggaran)}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Terpakai</dt>
          <dd className={`font-semibold ${persenAnggaran > 90 ? "text-rose-600" : "text-slate-800 dark:text-fg"}`}>{persenAnggaran}%</dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-line">
        <div className="flex -space-x-2">
          {p.anggota.map((u) => (
            <Avatar key={u.id} name={u.nama} size="sm" className="ring-2 ring-white dark:ring-surface" />
          ))}
        </div>
        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-fg-muted">
          <CalendarClock className="h-3.5 w-3.5" /> {tanggal(p.tenggat)}
        </span>
      </div>
    </div>
  )
}

export function ProjectBoard({ projects }: { projects: ProjectRow[] }) {
  const toast = useToast()
  const [status, setStatus] = useState<string>("semua")
  const [tampilan, setTampilan] = useState<"kartu" | "tabel">("kartu")
  const tambah = () => toast.info("Buka form proyek baru (demo)")
  usePintasanTambah(tambah)

  const rows = status === "semua" ? projects : projects.filter((p) => p.status === status)
  const hitung = (s: ProjectStatus) => projects.filter((p) => p.status === s).length

  const columns: FilterableColumn<ProjectRow>[] = [
    { key: "nama", header: "Proyek", cell: (p) => <span className="font-semibold text-slate-900 dark:text-fg">{p.nama}</span>, filterValue: (p) => `${p.kode} ${p.nama}`, sortValue: (p) => p.nama },
    { key: "klien", header: "Klien", cell: (p) => p.klien.perusahaan, filterValue: (p) => p.klien.perusahaan, sortValue: (p) => p.klien.perusahaan },
    { key: "progres", header: "Progres", cell: (p) => `${p.progres}%`, sortValue: (p) => p.progres },
    { key: "anggaran", header: "Anggaran", cell: (p) => rupiah(p.anggaran), sortValue: (p) => p.anggaran, headClassName: "text-right", cellClassName: "text-right tabular-nums" },
    { key: "tenggat", header: "Tenggat", cell: (p) => tanggal(p.tenggat), sortValue: (p) => p.tenggat },
    { key: "status", header: "Status", cell: (p) => <Badge variant={VARIAN_PROYEK[p.status]} size="sm">{p.status}</Badge>, filterValue: (p) => p.status, sortValue: (p) => p.status },
  ]

  return (
    <div className="space-y-5">
      <ListHeader
        icon={FolderKanban}
        title="Proyek"
        description="Pantau progres, anggaran, dan tenggat setiap proyek."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Aplikasi" }, { label: "Proyek" }]}
        action={
          <Button size="sm" pintasan="Ctrl+N" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={tambah}>
            Proyek Baru
          </Button>
        }
      />

      <StatGrid>
        <StatCard icon={FolderKanban} label="Total Proyek" value={projects.length} caption="seluruh status" />
        <StatCard icon={Rocket} tone="violet" label="Berjalan" value={hitung("Berjalan")} caption="sedang dikerjakan" />
        <StatCard icon={PauseCircle} tone="amber" label="Tertunda" value={hitung("Tertunda")} caption="perlu perhatian" />
        <StatCard icon={CheckCircle2} tone="emerald" label="Selesai" value={hitung("Selesai")} caption="sudah diserahkan" />
      </StatGrid>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={status} onChange={setStatus}>
          <TabList>
            <Tab value="semua">Semua</Tab>
            {PROJECT_STATUS.map((s) => (
              <Tab key={s} value={s}>{s}</Tab>
            ))}
          </TabList>
        </Tabs>
        <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-line dark:bg-surface">
          {([["kartu", LayoutGrid], ["tabel", List]] as const).map(([v, Icon]) => (
            <button
              key={v}
              onClick={() => setTampilan(v)}
              aria-label={`Tampilan ${v}`}
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${tampilan === v ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-100 dark:hover:bg-surface-hover"}`}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>

      {tampilan === "kartu" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>
      ) : (
        <Panel>
          <FilterableTable columns={columns} rows={rows} rowKey={(p) => p.id} searchPlaceholder="Cari proyek atau klien..." />
        </Panel>
      )}
    </div>
  )
}
