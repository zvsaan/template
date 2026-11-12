import React from "react"
import type { LucideIcon } from "lucide-react"

import { Breadcrumb, type BreadcrumbItem } from "@/components/ui"

export interface ListHeaderProps {
  icon: LucideIcon
  title: string
  description?: string
  breadcrumbs?: BreadcrumbItem[]
  /** Tombol di kanan, biasanya "Tambah" dengan pintasan Ctrl+N. */
  action?: React.ReactNode
}

/** Kepala halaman baku: breadcrumb, kotak ikon, judul, keterangan, aksi. */
export function ListHeader({ icon: Icon, title, description, breadcrumbs, action }: ListHeaderProps) {
  return (
    <div className="space-y-4">
      {breadcrumbs?.length ? <Breadcrumb items={breadcrumbs} /> : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-[16rem] flex-1 items-center gap-3">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-accent-100 bg-accent-50 text-[var(--accent-700)] shadow-2xs dark:border-accent-900/40 dark:bg-accent-900/30 dark:text-[var(--accent-primary)]">
            <Icon className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-fg sm:text-xl">{title}</h1>
            {description && <p className="mt-0.5 text-xs font-normal text-slate-500 dark:text-fg-muted">{description}</p>}
          </div>
        </div>
        {action}
      </div>
    </div>
  )
}
