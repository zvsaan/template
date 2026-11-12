"use client"

import { useState, type HTMLAttributes, type ReactNode } from "react"
import { Check, Code2, Copy, TableProperties } from "lucide-react"

import { cn } from "@/lib/cn"

/** Garis pemisah, opsional dengan teks di tengah. */
export function Divider({ label, className, vertical }: { label?: ReactNode; className?: string; vertical?: boolean }) {
  if (vertical) return <span className={cn("inline-block w-px self-stretch bg-line", className)} />
  if (!label) return <hr className={cn("border-line", className)} />
  return (
    <div className={cn("flex items-center gap-3 text-xs font-semibold text-fg-3", className)}>
      <span className="h-px flex-1 bg-line" />
      {label}
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

/** Tampilan tombol keyboard. */
export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-line bg-surface-2 px-1.5 text-[11px] font-semibold text-fg-2",
        className,
      )}
    >
      {children}
    </kbd>
  )
}

/** Tombol salin ke clipboard dengan umpan balik. */
export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [ok, setOk] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setOk(true)
          setTimeout(() => setOk(false), 1500)
        } catch {}
      }}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
        ok ? "bg-success-50 text-success-600 dark:bg-success-500/15" : "bg-surface-2 text-fg-2 hover:text-fg",
        className,
      )}
    >
      {ok ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {ok ? "Tersalin" : "Salin"}
    </button>
  )
}

/** Blok kode dengan tombol salin. */
export function CodeBlock({
  code,
  language = "tsx",
  className,
}: {
  code: string
  language?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-[#0f1730] text-[12.5px] leading-relaxed text-[#dbe5ff]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white/40">
        <span>{language}</span>
        <CopyButton text={code} className="bg-white/10 text-white/80 hover:text-white" />
      </div>
      <pre className="overflow-x-auto p-4 font-mono">
        <code>{code.trim()}</code>
      </pre>
    </div>
  )
}

export interface PropRow {
  name: string
  type: string
  default?: string
  description?: string
  required?: boolean
}

/** Tabel dokumentasi props sebuah komponen. */
export function PropsTable({ rows, className }: { rows: PropRow[]; className?: string }) {
  return (
    <div className={cn("overflow-x-auto rounded-2xl ring-1 ring-line", className)}>
      <table className="w-full text-left text-xs">
        <thead className="bg-surface-2 text-[10px] font-bold uppercase tracking-wider text-fg-3">
          <tr>
            <th className="px-4 py-2.5">Prop</th>
            <th className="px-4 py-2.5">Tipe</th>
            <th className="px-4 py-2.5">Default</th>
            <th className="px-4 py-2.5">Keterangan</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="px-4 py-2.5 font-mono font-semibold text-primary-600">
                {r.name}
                {r.required && <span className="text-danger-500">*</span>}
              </td>
              <td className="px-4 py-2.5 font-mono text-fg-2">{r.type}</td>
              <td className="px-4 py-2.5 font-mono text-fg-3">{r.default ?? "-"}</td>
              <td className="px-4 py-2.5 text-fg-2">{r.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export interface ComponentCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode
  description?: ReactNode
  /** Cuplikan cara pakai - muncul tombol "Kode" untuk membuka & menyalin. */
  code?: string
  /** Dokumentasi props - muncul tombol "Props". */
  props?: PropRow[]
}

/** Pembungkus demo komponen di halaman katalog: judul + deskripsi + contoh + (opsional) kode. */
export function ComponentCard({ title, description, code, props, children, className, ...rest }: ComponentCardProps) {
  const [showCode, setShowCode] = useState(false)
  const [showProps, setShowProps] = useState(false)
  return (
    <div className={cn("card-base", className)} {...rest}>
      <div className="flex items-start justify-between gap-3 rounded-t-[var(--radius-card)] border-b border-line px-6 py-4">
        <div>
          <h3 className="font-semibold">{title}</h3>
          {description && <p className="mt-0.5 text-xs text-fg-3">{description}</p>}
        </div>
        <div className="flex shrink-0 gap-1.5">
          {props && (
            <button
              type="button"
              onClick={() => setShowProps((s) => !s)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
                showProps
                  ? "bg-primary-50 text-primary-600 dark:bg-primary-500/15"
                  : "bg-surface-2 text-fg-2 hover:text-fg",
              )}
            >
              <TableProperties className="size-3.5" />
              Props
            </button>
          )}
          {code && (
            <button
              type="button"
              onClick={() => setShowCode((s) => !s)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
                showCode
                  ? "bg-primary-50 text-primary-600 dark:bg-primary-500/15"
                  : "bg-surface-2 text-fg-2 hover:text-fg",
              )}
            >
              <Code2 className="size-3.5" />
              Kode
            </button>
          )}
        </div>
      </div>
      <div className="p-6">{children}</div>
      {props && showProps && (
        <div className="px-6 pb-6 animate-fade-up">
          <PropsTable rows={props} />
        </div>
      )}
      {code && showCode && (
        <div className="px-6 pb-6 animate-fade-up">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  )
}

/** Baris demo dengan label kecil. */
export function DemoRow({ label, children, className }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-5 last:mb-0", className)}>
      {label && <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-fg-3">{label}</p>}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}
