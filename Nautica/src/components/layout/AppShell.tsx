"use client"

import type { ReactNode } from "react"

import { Breadcrumb, type Crumb } from "@/components/ui/navigation"

export interface AppShellProps {
  title: string
  /** Breadcrumb kecil di atas judul; default: [title]. */
  crumbs?: Crumb[]
  actions?: ReactNode
  children: ReactNode
}

/** Header halaman (breadcrumb → judul → aksi) + konten. Sidebar/topbar-nya ada di (admin)/layout.tsx. */
export function AppShell({ title, crumbs, actions, children }: AppShellProps) {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Breadcrumb items={crumbs ?? [{ label: title }]} className="mb-1.5" />
          <h1 className="text-2xl font-extrabold tracking-tight lg:text-[28px]">{title}</h1>
        </div>
        {actions}
      </div>
      <div className="animate-fade-up">{children}</div>
    </>
  )
}
