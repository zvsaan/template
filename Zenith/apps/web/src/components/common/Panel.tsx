import React from "react"

/** Wadah putih berbingkai untuk tabel & konten utama halaman. */
export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-2xs dark:border-line dark:bg-surface sm:p-5 ${className}`}>
      {children}
    </div>
  )
}

/** Kartu dengan judul — dipakai halaman demo komponen & dashboard. */
export function Section({
  title,
  description,
  action,
  children,
  className = "",
}: {
  title: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={`rounded-2xl border border-slate-200/80 bg-white/90 shadow-2xs dark:border-line dark:bg-surface ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-line">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-fg">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-slate-500 dark:text-fg-muted">{description}</p>}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  )
}
