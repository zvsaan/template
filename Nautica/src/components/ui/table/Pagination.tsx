"use client"

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react"

import { cn } from "@/lib/cn"

export interface PaginationProps {
  page: number
  totalPages: number
  onChange: (p: number) => void
  /** Jumlah halaman di kiri/kanan halaman aktif (default 1). */
  siblingCount?: number
  /** Tombol ke awal/akhir. */
  showEdges?: boolean
  size?: "sm" | "md"
  /** `simple` = hanya "Sebelumnya · 3 / 12 · Berikutnya". */
  variant?: "default" | "simple" | "outline"
  className?: string
}

function range(page: number, total: number, sib: number): (number | "…")[] {
  if (total <= 5 + sib * 2) return Array.from({ length: total }, (_, i) => i + 1)
  const set = new Set<number>([1, total])
  for (let i = page - sib; i <= page + sib; i++) if (i >= 1 && i <= total) set.add(i)
  const arr = [...set].sort((a, b) => a - b)
  const out: (number | "…")[] = []
  arr.forEach((n, i) => {
    if (i && n - arr[i - 1] > 1) out.push("…")
    out.push(n)
  })
  return out
}

export function Pagination({
  page,
  totalPages,
  onChange,
  siblingCount = 1,
  showEdges,
  size = "md",
  variant = "default",
  className,
}: PaginationProps) {
  const dim = size === "sm" ? "size-8 text-xs" : "size-9 text-sm"
  const btn = cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-colors focus-ring disabled:opacity-40",
    dim,
    variant === "outline"
      ? "border border-line-strong hover:border-primary-400 hover:text-primary-600"
      : "text-fg-2 hover:bg-surface-2",
  )
  const active =
    variant === "outline"
      ? "border-primary-500 bg-primary-50 text-primary-600 dark:bg-primary-500/15"
      : "bg-brand-gradient text-white shadow-[0_8px_20px_-8px_rgb(59_108_255/0.9)]"
  if (variant === "simple") {
    return (
      <nav className={cn("flex items-center gap-3", className)} aria-label="Pagination">
        <button className={btn} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Sebelumnya">
          <ChevronLeft className="size-4" />
        </button>
        <span className="text-sm text-fg-2">
          <b className="text-fg">{page}</b> / {totalPages}
        </span>
        <button
          className={btn}
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="Berikutnya"
        >
          <ChevronRight className="size-4" />
        </button>
      </nav>
    )
  }
  return (
    <nav className={cn("flex items-center gap-1", className)} aria-label="Pagination">
      {showEdges && (
        <button className={btn} disabled={page <= 1} onClick={() => onChange(1)} aria-label="Awal">
          <ChevronsLeft className="size-4" />
        </button>
      )}
      <button className={btn} disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Sebelumnya">
        <ChevronLeft className="size-4" />
      </button>
      {range(page, totalPages, siblingCount).map((n, i) =>
        n === "…" ? (
          <span key={`e${i}`} className="px-1 text-fg-3">
            …
          </span>
        ) : (
          <button
            key={n}
            onClick={() => onChange(n)}
            aria-current={n === page ? "page" : undefined}
            className={cn(btn, n === page && active)}
          >
            {n}
          </button>
        ),
      )}
      <button className={btn} disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Berikutnya">
        <ChevronRight className="size-4" />
      </button>
      {showEdges && (
        <button className={btn} disabled={page >= totalPages} onClick={() => onChange(totalPages)} aria-label="Akhir">
          <ChevronsRight className="size-4" />
        </button>
      )}
    </nav>
  )
}
