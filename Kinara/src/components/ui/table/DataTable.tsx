"use client";

import React, { ReactNode, useMemo, useState } from "react";
import Pagination from "@/components/ui/pagination/Pagination";

export type SortDirection = "asc" | "desc" | null;

/** Urutan kolom untuk mode server (biasanya disimpan di URL, mis. `?o=kolom&a=asc`). */
export interface Urutan<K extends string = string> {
  kolom: K;
  arah: "asc" | "desc";
}

export type Column<T> = {
  key: string;
  header: string;
  /** ambil nilai untuk render & sorting */
  accessor?: (row: T) => ReactNode;
  /** nilai khusus untuk sorting (jika beda dari accessor) */
  sortValue?: (row: T) => string | number;
  sortable?: boolean;
  /**
   * Arah saat kolom pertama kali diklik. Bawaan "asc" (Aâ†’Z, kecilâ†’besar);
   * tanggal & nominal sebaiknya "desc" supaya klik pertama = terbaru/terbesar.
   */
  urutPertama?: "asc" | "desc";
  align?: "left" | "center" | "right";
  width?: string;
  className?: string;
};

export type MobileCardField<T> = {
  label: ReactNode;
  value: ReactNode | ((row: T, index: number) => ReactNode);
  className?: string;
  containerClassName?: string;
};

type MobileFieldResolver<T> =
  | MobileCardField<T>[]
  | ((row: T, index: number) => MobileCardField<T>[]);

export type MobileCardConfig<T> = {
  title?: (row: T, index: number) => ReactNode;
  subtitle?: (row: T, index: number) => ReactNode;
  media?: (row: T, index: number) => ReactNode;
  badge?: (row: T, index: number) => ReactNode;
  primaryFields?: MobileFieldResolver<T>;
  detailFields?: MobileFieldResolver<T>;
  actions?: (row: T, index: number) => ReactNode;
  detailLabel?: string;
  initiallyOpen?: boolean;
};

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T, index: number) => string | number;
  onRowClick?: (row: T) => void;
  emptyState?: ReactNode;
  /** sort awal */
  defaultSort?: { key: string; direction: SortDirection };
  striped?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  getSearchText?: (row: T) => string;
  filterLayout?: "wrap" | "grid";
  toolbarLeft?: ReactNode;
  toolbarRight?: ReactNode;
  searchAlign?: "left" | "right";
  showRowNumber?: boolean;
  rowNumberHeader?: string;
  paginated?: boolean;
  defaultPageSize?: number;
  pageSizeOptions?: number[];
  mobileCard?: MobileCardConfig<T> | false;
  className?: string;
  /** Label urutan bawaan di pilihan "Urutkan" (tampilan HP). */
  labelUrutBawaan?: string;
  /**
   * Mode server: penyaringan, pengurutan, dan pemenggalan halaman dikerjakan
   * basis data, bukan komponen ini.
   *
   * Komponen ini TIDAK pernah mengurutkan baris di mode server: server hanya
   * mengirim satu halaman, jadi mengurutkannya di sini cuma menata ulang 10
   * baris yang kebetulan terkirim â€” salah, dan salahnya diam-diam. Klik
   * kolom `sortable` diteruskan lewat `onUrutChange` (ke URL), lalu server
   * mengurutkan seluruh data. Tanpa `onUrutChange`, panah sort tidak tampil.
   */
  server?: {
    /** Jumlah seluruh baris yang cocok dengan filter, bukan yang terkirim. */
    total: number;
    halaman: number;
    ukuranHalaman: number;
    onHalamanChange: (halaman: number) => void;
    onUkuranHalamanChange: (ukuran: number) => void;
    /** Nilai pencarian saat ini; komponen hanya menampilkan dan meneruskannya. */
    cari?: string;
    onCariChange?: (nilai: string) => void;
    /** Sedang menunggu data baru dari server. */
    memuat?: boolean;
    /** Urutan aktif dari URL; null = urutan bawaan kueri. */
    urut?: Urutan | null;
    onUrutChange?: (urut: Urutan | null) => void;
  };
}

function SortIcon({ direction }: { direction: SortDirection }) {
  return (
    <span className="inline-flex flex-col -space-y-1">
      <svg className={`h-3 w-3 ${direction === "asc" ? "text-(--color-primary)" : "text-(--text-muted)"}`} fill="currentColor" viewBox="0 0 20 20"><path d="M10 5l4 5H6l4-5z" /></svg>
      <svg className={`h-3 w-3 ${direction === "desc" ? "text-(--color-primary)" : "text-(--text-muted)"}`} fill="currentColor" viewBox="0 0 20 20"><path d="M10 15l-4-5h8l-4 5z" /></svg>
    </span>
  );
}

function DataTable<T>({
  columns,
  data,
  rowKey,
  onRowClick,
  emptyState,
  defaultSort,
  striped = false,
  searchable = false,
  searchPlaceholder = "Cari data...",
  getSearchText,
  filterLayout = "wrap",
  toolbarLeft,
  toolbarRight,
  searchAlign = "left",
  showRowNumber = false,
  rowNumberHeader = "No",
  paginated = false,
  defaultPageSize = 10,
  pageSizeOptions = [10, 20, 50, 100],
  mobileCard,
  className = "",
  labelUrutBawaan = "Terbaru diinput",
  server,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(defaultSort?.key ?? null);
  const [sortDir, setSortDir] = useState<SortDirection>(defaultSort?.direction ?? null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [expandedMobileRows, setExpandedMobileRows] = useState<Record<string, boolean>>({});

  // Dalam mode server, nilai pencarian diambil dari props supaya URL tetap
  // menjadi satu-satunya sumber kebenaran.
  const aktifCari = server ? server.cari ?? "" : searchTerm;
  const bisaUrut = (col: Column<T>) => Boolean(col.sortable) && (!server || Boolean(server.onUrutChange));
  const kolomUrut = columns.filter(bisaUrut);

  const urutAktif: Urutan | null = server
    ? server.urut ?? null
    : sortKey && sortDir
      ? { kolom: sortKey, arah: sortDir }
      : null;

  const terapkanUrut = (u: Urutan | null) => {
    if (server) {
      server.onUrutChange?.(u);
      return;
    }
    setSortKey(u?.kolom ?? null);
    setSortDir(u?.arah ?? null);
    setCurrentPage(1);
  };

  // Siklus klik: arah pertama kolom â†’ kebalikannya â†’ kembali ke urutan bawaan.
  const handleSort = (col: Column<T>) => {
    if (!bisaUrut(col)) return;
    const pertama = col.urutPertama ?? "asc";
    if (urutAktif?.kolom !== col.key) terapkanUrut({ kolom: col.key, arah: pertama });
    else if (urutAktif.arah === pertama) terapkanUrut({ kolom: col.key, arah: pertama === "asc" ? "desc" : "asc" });
    else terapkanUrut(null);
  };

  const filteredData = useMemo(() => {
    if (server) return data;
    const query = searchTerm.trim().toLowerCase();
    if (!query) return data;

    return data.filter((row) => {
      const text = getSearchText
        ? getSearchText(row)
        : columns
            .map((col) => col.sortValue?.(row) ?? col.accessor?.(row) ?? "")
            .join(" ");

      return String(text).toLowerCase().includes(query);
    });
  }, [columns, data, getSearchText, searchTerm, server]);

  const sortedData = useMemo(() => {
    if (server) return filteredData;
    if (!sortKey || !sortDir) return filteredData;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return filteredData;
    const getVal = (row: T): string | number => {
      if (col.sortValue) return col.sortValue(row);
      const v = col.accessor?.(row);
      return typeof v === "number" ? v : String(v ?? "");
    };
    return [...filteredData].sort((a, b) => {
      const va = getVal(a);
      const vb = getVal(b);
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortKey, sortDir, columns, server]);

  const alignCls = (a?: "left" | "center" | "right") =>
    a === "center" ? "text-center" : a === "right" ? "text-right" : "text-left";

  const ukuran = server ? server.ukuranHalaman : pageSize;
  const totalBaris = server ? server.total : sortedData.length;
  const totalPages = paginated || server ? Math.max(1, Math.ceil(totalBaris / ukuran)) : 1;
  const clampedPage = server ? Math.min(server.halaman, totalPages) : Math.min(currentPage, totalPages);
  // Dalam mode server, `data` SUDAH berisi tepat satu halaman.
  const visibleData = server
    ? data
    : paginated
      ? sortedData.slice((clampedPage - 1) * pageSize, clampedPage * pageSize)
      : sortedData;
  const rowNumberOffset = paginated || server ? (clampedPage - 1) * ukuran : 0;
  const mobileEnabled = mobileCard !== false;
  const mobileConfig = mobileCard || undefined;
  const actionColumns = columns.filter((col) => /action|aksi/i.test(`${col.key} ${col.header}`));
  const mobileDataColumns = columns.filter(
    (col) => !/action|aksi/i.test(`${col.key} ${col.header}`) && col.header.trim().length > 0,
  );

  const renderCell = (col: Column<T>, row: T) =>
    col.accessor?.(row) ?? col.sortValue?.(row) ?? "";

  const resolveFields = (
    resolver: MobileFieldResolver<T> | undefined,
    row: T,
    index: number,
    fallback: MobileCardField<T>[],
  ) => {
    if (!resolver) return fallback;
    return typeof resolver === "function" ? resolver(row, index) : resolver;
  };

  const defaultMobileFields = (row: T, start: number, end?: number): MobileCardField<T>[] =>
    mobileDataColumns.slice(start, end).map((col) => ({
      label: col.header,
      value: renderCell(col, row),
    }));

  return (
    <div className={`min-w-0 max-w-full ${className}`}>
      {(searchable || toolbarLeft || toolbarRight) && (
        <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          {/* flex-wrap: pencarian + filter turun ke baris baru di layar sempit, tidak meluber. */}
          <div className={filterLayout === "grid" ? "grid min-w-0 flex-1 grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-4 [&>div]:w-full! [&>div]:min-w-0" : "flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"}>
            {searchable && searchAlign === "left" && (
              <TableSearch
                value={aktifCari}
                placeholder={searchPlaceholder}
                onChange={(value) => {
                  if (server) {
                    server.onCariChange?.(value);
                    return;
                  }
                  setSearchTerm(value);
                  setCurrentPage(1);
                }}
              />
            )}
            {toolbarLeft}
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center xl:w-auto xl:justify-end [&>button]:w-full sm:[&>button]:w-auto">
            {toolbarRight}
            {searchable && searchAlign === "right" && (
              <TableSearch
                value={aktifCari}
                placeholder={searchPlaceholder}
                onChange={(value) => {
                  if (server) {
                    server.onCariChange?.(value);
                    return;
                  }
                  setSearchTerm(value);
                  setCurrentPage(1);
                }}
              />
            )}
          </div>
        </div>
      )}
      {mobileEnabled && kolomUrut.length > 0 && (
        // Kartu di HP tidak punya judul kolom untuk diklik, jadi pilihannya di sini.
        <label className="mb-3 flex items-center gap-2 text-sm text-(--text-caption) md:hidden">
          <span className="shrink-0">Urutkan</span>
          <select
            value={urutAktif ? `${urutAktif.kolom}:${urutAktif.arah}` : ""}
            onChange={(event) => {
              const [kolom, arah] = event.target.value.split(":");
              terapkanUrut(kolom ? { kolom, arah: arah === "asc" ? "asc" : "desc" } : null);
            }}
            className="h-9 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white/70 px-2.5 text-sm font-medium text-(--text-body) outline-none transition focus:border-(--color-primary) focus:ring-3 focus:ring-(--color-primary)/15 dark:border-brand-500/25 dark:bg-white/4 dark:focus:border-(--color-primary) dark:focus:ring-(--color-primary)/15"
          >
            <option value="">{labelUrutBawaan}</option>
            {kolomUrut.flatMap((col) => {
              const urutan: ("asc" | "desc")[] = col.urutPertama === "desc" ? ["desc", "asc"] : ["asc", "desc"];
              return urutan.map((arah) => (
                <option key={`${col.key}:${arah}`} value={`${col.key}:${arah}`}>
                  {col.header} {arah === "asc" ? "â†‘" : "â†“"}
                </option>
              ));
            })}
          </select>
        </label>
      )}
      {mobileEnabled && (
        <div className="space-y-3 md:hidden">
          {visibleData.length === 0 ? (
            <div className="rounded-xl border border-(--border-default) bg-(--surface-card) px-4 py-8 text-center">
              {emptyState || <span className="text-sm text-(--text-muted)">Tidak ada data</span>}
            </div>
          ) : (
            visibleData.map((row, i) => {
              const absoluteIndex = rowNumberOffset + i;
              const rowId = String(rowKey(row, absoluteIndex));
              const isExpanded = expandedMobileRows[rowId] ?? mobileConfig?.initiallyOpen ?? false;
              const title = mobileConfig?.title?.(row, absoluteIndex) ?? renderCell(mobileDataColumns[0] ?? columns[0], row);
              const subtitle = mobileConfig?.subtitle?.(row, absoluteIndex);
              const media = mobileConfig?.media?.(row, absoluteIndex);
              const badge = mobileConfig?.badge?.(row, absoluteIndex) ?? (
                actionColumns.length === columns.length
                  ? null
                  : columns.find((col) => /status/i.test(`${col.key} ${col.header}`))?.accessor?.(row)
              );
              const primaryFields = resolveFields(
                mobileConfig?.primaryFields,
                row,
                absoluteIndex,
                defaultMobileFields(row, 1, 5),
              );
              const detailFields = resolveFields(
                mobileConfig?.detailFields,
                row,
                absoluteIndex,
                defaultMobileFields(row, 5),
              );
              const actions = mobileConfig?.actions?.(row, absoluteIndex) ?? actionColumns.map((col) => renderCell(col, row));
              const hasDetails = detailFields.length > 0;
              const hasActions = Array.isArray(actions) ? actions.length > 0 : Boolean(actions);

              return (
                <article key={rowId} className="rounded-xl border border-(--border-default) bg-(--surface-card) p-4 shadow-theme-xs">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      {media && <div className="shrink-0">{media}</div>}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-(--text-heading)">{title}</div>
                        {subtitle && <div className="mt-1 text-xs text-(--text-caption)">{subtitle}</div>}
                      </div>
                    </div>
                    {badge && <div className="shrink-0">{badge}</div>}
                  </div>

                  {primaryFields.length > 0 && (
                    <dl className="mt-4 grid grid-cols-2 gap-3">
                      {primaryFields.map((field, fieldIndex) => (
                        <div key={`${rowId}-primary-${fieldIndex}`} className={`min-w-0 ${field.containerClassName ?? ""}`}>
                          <dt className="text-[11px] text-(--text-caption)">{field.label}</dt>
                          <dd className={`mt-1 wrap-break-word text-sm font-medium text-(--text-heading) ${field.className ?? ""}`}>
                            {typeof field.value === "function" ? field.value(row, absoluteIndex) : field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {hasDetails && isExpanded && (
                    <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-(--border-light) pt-4">
                      {detailFields.map((field, fieldIndex) => (
                        <div key={`${rowId}-detail-${fieldIndex}`} className={`grid grid-cols-[96px_minmax(0,1fr)] gap-3 sm:grid-cols-[120px_minmax(0,1fr)] ${field.containerClassName ?? ""}`}>
                          <dt className="text-xs text-(--text-caption)">{field.label}</dt>
                          <dd className={`min-w-0 wrap-break-word text-sm font-medium text-(--text-heading) ${field.className ?? ""}`}>
                            {typeof field.value === "function" ? field.value(row, absoluteIndex) : field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {(hasDetails || hasActions || onRowClick) && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-(--border-light) pt-3">
                      {hasDetails ? (
                        <button
                          type="button"
                          onClick={() => setExpandedMobileRows((current) => ({ ...current, [rowId]: !isExpanded }))}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-(--color-primary) transition hover:bg-(--color-primary-light)"
                        >
                          {isExpanded ? "Tutup detail" : mobileConfig?.detailLabel ?? "Lihat detail"}
                          <svg className={`h-4 w-4 transition ${isExpanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      ) : <span />}
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        {Array.isArray(actions) ? actions.map((action, actionIndex) => <React.Fragment key={actionIndex}>{action}</React.Fragment>) : actions}
                        {onRowClick && !hasActions && (
                          <button
                            type="button"
                            onClick={() => onRowClick(row)}
                            className="rounded-lg bg-(--color-primary) px-3 py-1.5 text-sm font-semibold text-(--color-primary-text) transition hover:bg-(--color-primary-hover)"
                          >
                            Buka
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      <div className={`${mobileEnabled ? "hidden md:block" : ""} min-w-0 max-w-full overflow-x-auto custom-scrollbar rounded-xl border border-(--border-default)`}>
        <table className="w-full min-w-full border-collapse">
          <thead>
            <tr className="border-b border-(--border-default) bg-(--surface-muted)">
              {showRowNumber && (
                <th className="w-16 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-(--text-caption)">
                  {rowNumberHeader}
                </th>
              )}
              {columns.map((col) => {
                const active = urutAktif?.kolom === col.key;
                return (
                  <th
                    key={col.key}
                    style={{ width: col.width }}
                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider text-(--text-caption) ${alignCls(col.align)}`}
                  >
                    {bisaUrut(col) ? (
                      <button
                        type="button"
                        onClick={() => handleSort(col)}
                        className={`inline-flex items-center gap-1.5 transition-colors hover:text-(--text-heading) ${active ? "text-(--text-heading)" : ""} ${col.align === "right" ? "flex-row-reverse" : ""}`}
                      >
                        {col.header}
                        <SortIcon direction={active ? urutAktif?.arah ?? null : null} />
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visibleData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (showRowNumber ? 1 : 0)} className="px-4 py-10 text-center">
                  {emptyState || <span className="text-sm text-(--text-muted)">Tidak ada data</span>}
                </td>
              </tr>
            ) : (
              visibleData.map((row, i) => (
                <tr
                  key={rowKey(row, rowNumberOffset + i)}
                  onClick={() => onRowClick?.(row)}
                  className={[
                    "border-b border-(--border-light) transition-colors last:border-0",
                    onRowClick ? "cursor-pointer hover:bg-(--surface-muted)" : "",
                    striped && i % 2 === 1 ? "bg-(--surface-muted)/40" : "",
                  ].join(" ")}
                >
                  {showRowNumber && (
                    <td className="px-4 py-3 text-sm font-medium tabular-nums text-(--text-muted)">
                      {rowNumberOffset + i + 1}
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className={`px-4 py-3 text-sm text-(--text-body) ${alignCls(col.align)} ${col.className ?? ""}`}>
                      {col.accessor ? col.accessor(row) : null}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {(paginated || server) && (
        <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-sm text-(--text-caption)">
            <span>Tampilkan</span>
            <select
              value={ukuran}
              onChange={(event) => {
                const nilai = Number(event.target.value);
                if (server) {
                  server.onUkuranHalamanChange(nilai);
                  return;
                }
                setPageSize(nilai);
                setCurrentPage(1);
              }}
              className="h-9 rounded-lg border border-gray-200 bg-white/70 px-2.5 text-sm font-medium text-(--text-body) outline-none transition focus:border-(--color-primary) focus:ring-3 focus:ring-(--color-primary)/15 dark:border-brand-500/25 dark:bg-white/4 dark:focus:border-(--color-primary) dark:focus:ring-(--color-primary)/15"
            >
              {pageSizeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <span>per halaman</span>
            <span className="hidden text-(--text-muted) sm:inline">Â·</span>
            <span>
              {totalBaris
                ? `Menampilkan ${rowNumberOffset + 1}â€“${Math.min(rowNumberOffset + visibleData.length, totalBaris)} dari ${totalBaris} data`
                : "0 data"}
            </span>
            {server?.memuat && <span className="text-(--text-muted)">Â· memuatâ€¦</span>}
          </div>
          <Pagination
            currentPage={clampedPage}
            totalPages={totalPages}
            onPageChange={server ? server.onHalamanChange : setCurrentPage}
          />
        </div>
      )}
    </div>
  );
}

function TableSearch({
  value,
  placeholder,
  onChange,
}: {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative w-full sm:w-72 xl:w-80">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-(--text-muted)">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-gray-200 bg-white/70 py-2 pl-9 pr-3 text-sm text-(--text-heading) shadow-theme-xs outline-none transition placeholder:text-gray-400 focus:border-(--color-primary) focus:ring-3 focus:ring-(--color-primary)/15 dark:border-brand-500/25 dark:bg-white/4 dark:placeholder:text-white/30 dark:focus:border-(--color-primary) dark:focus:ring-(--color-primary)/15"
      />
    </div>
  );
}

export default DataTable;
