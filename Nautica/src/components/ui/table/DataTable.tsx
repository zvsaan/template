"use client"

import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronDown,
  ChevronRight,
  Columns3,
  Download,
  Rows3,
  Search,
} from "lucide-react"

import { cn } from "@/lib/cn"
import { Checkbox } from "../input/Checkbox"
import { Dropdown } from "../overlay/Dropdown"
import { EmptyState, Skeleton } from "../feedback/Feedback"
import { Pagination } from "./Pagination"
import { Table, TBody, TD, TH, THead, TR } from "./Table"

export interface DataColumn<T> {
  key: string
  header: ReactNode
  render?: (row: T) => ReactNode
  /** Nilai untuk sort/search bila bukan primitif di `row[key]`. */
  value?: (row: T) => string | number
  sortable?: boolean
  align?: "left" | "center" | "right"
  width?: string
  className?: string
  /** Bisa disembunyikan lewat menu kolom (default true). */
  hideable?: boolean
  /** Tersembunyi saat awal. */
  hidden?: boolean
}

export interface DataTableProps<T> {
  columns: DataColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string | number
  /** Fitur toolbar */
  searchable?: boolean
  searchPlaceholder?: string
  columnToggle?: boolean
  densityToggle?: boolean
  exportCsv?: boolean | string
  toolbarLeft?: ReactNode
  toolbarRight?: ReactNode
  /** Fitur baris */
  selectable?: boolean
  selected?: (string | number)[]
  onSelectedChange?: (keys: (string | number)[]) => void
  rowNumbers?: boolean
  striped?: boolean
  stickyHeader?: boolean
  onRowClick?: (row: T) => void
  /** Baris bisa dibuka — render detail. */
  expandable?: (row: T) => ReactNode
  /** Kolom aksi di kanan tiap baris. */
  actions?: (row: T) => ReactNode
  /** Pagination (client-side). 0 = tanpa pagination. */
  pageSize?: number
  pageSizeOptions?: number[]
  /** State */
  loading?: boolean
  empty?: ReactNode
  /** Di layar < md baris jadi kartu (default true). */
  mobileCards?: boolean
  /** Kelas kontainer; pakai "rounded-none shadow-none" saat ditaruh di dalam Card padding=none. */
  className?: string
  /** Server mode: matikan sort/search/pagination client, kirim lewat callback. */
  server?: {
    total: number
    page: number
    onPageChange: (p: number) => void
    onSearch?: (q: string) => void
    onSort?: (key: string | null, dir: "asc" | "desc" | null) => void
  }
}

type Dir = "asc" | "desc" | null

export function DataTable<T extends Record<string, unknown>>({
  columns,
  rows,
  rowKey,
  searchable,
  searchPlaceholder = "Cari…",
  columnToggle,
  densityToggle,
  exportCsv,
  toolbarLeft,
  toolbarRight,
  selectable,
  selected,
  onSelectedChange,
  rowNumbers,
  striped,
  stickyHeader,
  onRowClick,
  expandable,
  actions,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [5, 10, 20, 50],
  loading,
  empty,
  mobileCards = true,
  className,
  server,
}: DataTableProps<T>) {
  const [q, setQ] = useState("")
  const [sort, setSort] = useState<{ key: string; dir: Dir }>({ key: "", dir: null })
  const [hidden, setHidden] = useState<Set<string>>(() => new Set(columns.filter((c) => c.hidden).map((c) => c.key)))
  const [dense, setDense] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(initialPageSize)
  const [innerSel, setInnerSel] = useState<(string | number)[]>([])
  const [expanded, setExpanded] = useState<Set<string | number>>(new Set())
  const sel = selected ?? innerSel
  const setSel = (k: (string | number)[]) => {
    setInnerSel(k)
    onSelectedChange?.(k)
  }

  const getVal = (r: T, c: DataColumn<T>) => (c.value ? c.value(r) : ((r[c.key] as string | number | undefined) ?? ""))
  const visibleCols = columns.filter((c) => !hidden.has(c.key))

  const processed = useMemo(() => {
    if (server) return rows
    let out = rows
    if (q) {
      const k = q.toLowerCase()
      out = out.filter((r) => columns.some((c) => String(getVal(r, c)).toLowerCase().includes(k)))
    }
    if (sort.dir) {
      const c = columns.find((x) => x.key === sort.key)
      if (c)
        out = [...out].sort((a, b) => {
          const va = getVal(a, c),
            vb = getVal(b, c)
          const cmp = typeof va === "number" && typeof vb === "number" ? va - vb : String(va).localeCompare(String(vb))
          return sort.dir === "asc" ? cmp : -cmp
        })
    }
    return out
  }, [rows, q, sort, columns, server]) // eslint-disable-line react-hooks/exhaustive-deps

  const total = server ? server.total : processed.length
  const totalPages = initialPageSize === 0 ? 1 : Math.max(1, Math.ceil(total / pageSize))
  const curPage = server ? server.page : Math.min(page, totalPages)
  const pageRows =
    server || initialPageSize === 0 ? processed : processed.slice((curPage - 1) * pageSize, curPage * pageSize)
  useEffect(() => {
    setPage(1)
  }, [q, pageSize])

  const toggleSort = (c: DataColumn<T>) => {
    if (!c.sortable) return
    const next: Dir = sort.key !== c.key ? "asc" : sort.dir === "asc" ? "desc" : sort.dir === "desc" ? null : "asc"
    setSort({ key: c.key, dir: next })
    server?.onSort?.(next ? c.key : null, next)
  }
  const allOnPage = pageRows.length > 0 && pageRows.every((r) => sel.includes(rowKey(r)))
  const toggleAll = () =>
    setSel(
      allOnPage
        ? sel.filter((k) => !pageRows.some((r) => rowKey(r) === k))
        : [...new Set([...sel, ...pageRows.map(rowKey)])],
    )
  const toggleOne = (k: string | number) => setSel(sel.includes(k) ? sel.filter((x) => x !== k) : [...sel, k])
  const toggleExpand = (k: string | number) =>
    setExpanded((s) => {
      const n = new Set(s)
      n.has(k) ? n.delete(k) : n.add(k)
      return n
    })

  const downloadCsv = () => {
    const head = visibleCols.map((c) => JSON.stringify(String(typeof c.header === "string" ? c.header : c.key)))
    const body = processed.map((r) => visibleCols.map((c) => JSON.stringify(String(getVal(r, c)))).join(","))
    const blob = new Blob([[head.join(","), ...body].join("\n")], { type: "text/csv;charset=utf-8" })
    const a = document.createElement("a")
    a.href = URL.createObjectURL(blob)
    a.download = typeof exportCsv === "string" ? exportCsv : "data.csv"
    a.click()
  }

  const align = { left: "text-left", center: "text-center", right: "text-right" }
  const pad = dense ? "py-2" : "py-3.5"
  const extraCols = (selectable ? 1 : 0) + (rowNumbers ? 1 : 0) + (expandable ? 1 : 0) + (actions ? 1 : 0)
  const hasToolbar = searchable || columnToggle || densityToggle || exportCsv || toolbarLeft || toolbarRight

  return (
    <div className={cn("card-base overflow-hidden", className)}>
      {hasToolbar && (
        <div className="flex flex-wrap items-center gap-2 p-4">
          {searchable && (
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-3" />
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value)
                  server?.onSearch?.(e.target.value)
                }}
                placeholder={searchPlaceholder}
                className="h-9 w-60 rounded-full border border-line-strong bg-surface pl-10 pr-4 text-sm outline-none placeholder:text-fg-3 focus-ring"
              />
            </div>
          )}
          {toolbarLeft}
          {sel.length > 0 && (
            <span className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700 dark:bg-primary-500/15 dark:text-primary-300">
              {sel.length} dipilih
            </span>
          )}
          <div className="ml-auto flex items-center gap-2">
            {toolbarRight}
            {densityToggle && (
              <button
                onClick={() => setDense((d) => !d)}
                title="Kepadatan"
                className={cn(
                  "inline-flex size-9 items-center justify-center rounded-full border border-line-strong text-fg-2 hover:text-primary-600",
                  dense && "bg-primary-50 text-primary-600",
                )}
              >
                <Rows3 className="size-4" />
              </button>
            )}
            {columnToggle && (
              <Dropdown
                closeOnSelect={false}
                width="w-56"
                trigger={
                  <button
                    title="Kolom"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-line-strong text-fg-2 hover:text-primary-600"
                  >
                    <Columns3 className="size-4" />
                  </button>
                }
                items={[
                  { label: "Tampilkan kolom", header: true },
                  ...columns
                    .filter((c) => c.hideable !== false)
                    .map((c) => ({
                      label: typeof c.header === "string" ? c.header : c.key,
                      checked: !hidden.has(c.key),
                      onSelect: () =>
                        setHidden((h) => {
                          const n = new Set(h)
                          n.has(c.key) ? n.delete(c.key) : n.add(c.key)
                          return n
                        }),
                    })),
                ]}
              />
            )}
            {exportCsv && (
              <button
                onClick={downloadCsv}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-sm font-semibold text-fg-2 hover:text-primary-600"
              >
                <Download className="size-4" />
                CSV
              </button>
            )}
          </div>
        </div>
      )}

      <Table className="rounded-none" wrapperClassName={cn(mobileCards && "hidden md:block")}>
        <THead className={cn(stickyHeader && "sticky top-0 z-10")}>
          <tr>
            {expandable && <TH className="w-10" />}
            {selectable && (
              <TH className="w-10">
                <Checkbox checked={allOnPage} onChange={toggleAll} aria-label="Pilih semua" />
              </TH>
            )}
            {rowNumbers && <TH className="w-12">#</TH>}
            {visibleCols.map((c) => (
              <TH
                key={c.key}
                style={{ width: c.width }}
                className={cn(
                  align[c.align ?? "left"],
                  c.className,
                  c.sortable && "cursor-pointer select-none hover:text-fg",
                )}
                onClick={() => toggleSort(c)}
                aria-sort={
                  sort.key === c.key && sort.dir ? (sort.dir === "asc" ? "ascending" : "descending") : undefined
                }
              >
                <span className={cn("inline-flex items-center gap-1", c.align === "right" && "flex-row-reverse")}>
                  {c.header}
                  {c.sortable &&
                    (sort.key === c.key && sort.dir === "asc" ? (
                      <ArrowUp className="size-3 text-primary-500" />
                    ) : sort.key === c.key && sort.dir === "desc" ? (
                      <ArrowDown className="size-3 text-primary-500" />
                    ) : (
                      <ArrowUpDown className="size-3 opacity-50" />
                    ))}
                </span>
              </TH>
            ))}
            {actions && <TH className="w-16 text-right">Aksi</TH>}
          </tr>
        </THead>
        <TBody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={`sk${i}`}>
                {Array.from({ length: visibleCols.length + extraCols }).map((_, j) => (
                  <TD key={j} className={pad}>
                    <Skeleton className="h-4 w-full" />
                  </TD>
                ))}
              </tr>
            ))
          ) : pageRows.length === 0 ? (
            <tr>
              <TD colSpan={visibleCols.length + extraCols} className="p-0">
                <EmptyState
                  className="py-12"
                  title={q ? `Tidak ada hasil untuk “${q}”` : "Belum ada data"}
                  description={q ? "Coba kata kunci lain." : typeof empty === "string" ? empty : undefined}
                  action={
                    q ? (
                      <button
                        onClick={() => setQ("")}
                        className="text-sm font-semibold text-primary-600 hover:underline"
                      >
                        Hapus pencarian
                      </button>
                    ) : undefined
                  }
                />
              </TD>
            </tr>
          ) : (
            pageRows.map((r, i) => {
              const k = rowKey(r)
              const isSel = sel.includes(k)
              const isExp = expanded.has(k)
              return (
                <Fragment key={k}>
                  <TR
                    onClick={onRowClick ? () => onRowClick(r) : undefined}
                    className={cn(
                      onRowClick && "cursor-pointer",
                      striped && i % 2 === 1 && "bg-surface-2/40",
                      isSel && "bg-primary-25 dark:bg-primary-500/5",
                    )}
                  >
                    {expandable && (
                      <TD className={pad}>
                        <button
                          aria-label="Buka detail"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleExpand(k)
                          }}
                          className="rounded-full p-1 text-fg-3 hover:bg-surface-2 hover:text-fg"
                        >
                          {isExp ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
                        </button>
                      </TD>
                    )}
                    {selectable && (
                      <TD className={pad} onClick={(e) => e.stopPropagation()}>
                        <Checkbox checked={isSel} onChange={() => toggleOne(k)} aria-label="Pilih baris" />
                      </TD>
                    )}
                    {rowNumbers && (
                      <TD className={cn(pad, "text-fg-3")}>
                        {(curPage - 1) * (initialPageSize === 0 ? 0 : pageSize) + i + 1}
                      </TD>
                    )}
                    {visibleCols.map((c) => (
                      <TD key={c.key} className={cn(pad, align[c.align ?? "left"], c.className)}>
                        {c.render ? c.render(r) : String(getVal(r, c))}
                      </TD>
                    ))}
                    {actions && (
                      <TD className={cn(pad, "text-right")} onClick={(e) => e.stopPropagation()}>
                        {actions(r)}
                      </TD>
                    )}
                  </TR>
                  {expandable && isExp && (
                    <tr className="bg-surface-2/40">
                      <TD colSpan={visibleCols.length + extraCols} className="px-6 py-4 animate-fade-up">
                        {expandable(r)}
                      </TD>
                    </tr>
                  )}
                </Fragment>
              )
            })
          )}
        </TBody>
      </Table>

      {/* Mode kartu untuk layar sempit */}
      {mobileCards && (
        <ul className="flex flex-col gap-3 p-4 md:hidden">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <li key={i} className="rounded-2xl bg-surface-2/60 p-4">
                <Skeleton className="mb-2 h-4 w-1/2" />
                <Skeleton className="h-4 w-3/4" />
              </li>
            ))
          ) : pageRows.length === 0 ? (
            <li>
              <EmptyState className="py-10" title={q ? `Tidak ada hasil untuk “${q}”` : "Belum ada data"} />
            </li>
          ) : (
            pageRows.map((r) => {
              const k = rowKey(r)
              const isSel = sel.includes(k)
              const [first, ...rest] = visibleCols
              return (
                <li
                  key={k}
                  className={cn(
                    "rounded-2xl bg-surface-2/60 p-4 ring-1 ring-line",
                    isSel && "ring-primary-400 bg-primary-25 dark:bg-primary-500/5",
                  )}
                  onClick={onRowClick ? () => onRowClick(r) : undefined}
                >
                  <div className="flex items-start gap-3">
                    {selectable && (
                      <span onClick={(e) => e.stopPropagation()}>
                        <Checkbox checked={isSel} onChange={() => toggleOne(k)} aria-label="Pilih" />
                      </span>
                    )}
                    <div className="min-w-0 flex-1 text-sm font-semibold">
                      {first?.render ? first.render(r) : first ? String(getVal(r, first)) : null}
                    </div>
                    {actions && <span onClick={(e) => e.stopPropagation()}>{actions(r)}</span>}
                  </div>
                  {rest.length > 0 && (
                    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      {rest.map((c) => (
                        <div key={c.key} className="min-w-0">
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-fg-3">
                            {typeof c.header === "string" ? c.header : c.key}
                          </dt>
                          <dd className="mt-0.5 truncate">{c.render ? c.render(r) : String(getVal(r, c))}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {expandable && <div className="mt-3 border-t border-line pt-3 text-sm">{expandable(r)}</div>}
                </li>
              )
            })
          )}
        </ul>
      )}

      {initialPageSize !== 0 && total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-sm text-fg-2">
          <div className="flex items-center gap-2">
            <span>
              Menampilkan{" "}
              <b className="text-fg">
                {(curPage - 1) * pageSize + 1}–{Math.min(curPage * pageSize, total)}
              </b>{" "}
              dari <b className="text-fg">{total}</b>
            </span>
            {!server && (
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="h-8 rounded-full border border-line-strong bg-surface px-2.5 text-xs font-semibold outline-none focus-ring"
              >
                {pageSizeOptions.map((n) => (
                  <option key={n} value={n}>
                    {n} / hal
                  </option>
                ))}
              </select>
            )}
          </div>
          <Pagination
            page={curPage}
            totalPages={totalPages}
            onChange={(p) => (server ? server.onPageChange(p) : setPage(p))}
            size="sm"
          />
        </div>
      )}
    </div>
  )
}
