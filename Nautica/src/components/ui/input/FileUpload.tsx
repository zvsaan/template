"use client"

import { useEffect, useRef, useState, type DragEvent, type ReactNode } from "react"
import { CheckCircle2, FileText, ImageIcon, UploadCloud, X, XCircle } from "lucide-react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"

export interface UploadItem {
  id: string
  file: File
  preview?: string
  progress: number
  status: "uploading" | "done" | "error"
  error?: string
}

export interface FileUploadProps extends Omit<FieldProps, "children" | "htmlFor"> {
  /** mis. "image/*,.pdf" */
  accept?: string
  multiple?: boolean
  /** Maks ukuran per file (MB). */
  maxSizeMb?: number
  /** Maks jumlah file. */
  maxFiles?: number
  /** Validator tambahan — kembalikan pesan error atau null. */
  validate?: (f: File) => string | null
  onChange?: (items: UploadItem[]) => void
  onReject?: (file: File, reason: string) => void
  /** Simulasikan progres unggah (default true; matikan bila pakai upload asli). */
  simulateProgress?: boolean
  icon?: ReactNode
  title?: ReactNode
  description?: ReactNode
  /** `compact` = satu baris tipis. */
  variant?: "default" | "compact"
  className?: string
}

const fmt = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} KB`)
const matches = (f: File, accept?: string) =>
  !accept ||
  accept
    .split(",")
    .map((a) => a.trim())
    .some(
      (a) =>
        a === "*" ||
        (a.endsWith("/*")
          ? f.type.startsWith(a.slice(0, -1))
          : a.startsWith(".")
            ? f.name.toLowerCase().endsWith(a.toLowerCase())
            : f.type === a),
    )

/** Dropzone: drag & drop, validasi tipe/ukuran/jumlah, preview gambar, progres per file. */
export function FileUpload({
  accept,
  multiple = true,
  maxSizeMb,
  maxFiles,
  validate,
  onChange,
  onReject,
  simulateProgress = true,
  icon,
  title,
  description,
  variant = "default",
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: FileUploadProps) {
  const ref = useRef<HTMLInputElement>(null)
  const [items, setItems] = useState<UploadItem[]>([])
  const [over, setOver] = useState(false)
  const [localErr, setLocalErr] = useState<string | null>(null)

  useEffect(() => {
    onChange?.(items)
  }, [items]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => items.forEach((i) => i.preview && URL.revokeObjectURL(i.preview)), []) // eslint-disable-line react-hooks/exhaustive-deps

  const add = (list: FileList | null) => {
    if (!list) return
    setLocalErr(null)
    const incoming = Array.from(list)
    const room = maxFiles ? Math.max(0, maxFiles - items.length) : incoming.length
    const next: UploadItem[] = []
    for (const f of multiple ? incoming : incoming.slice(0, 1)) {
      let reason: string | null = null
      if (!matches(f, accept)) reason = "Tipe file tidak didukung"
      else if (maxSizeMb && f.size > maxSizeMb * 1e6) reason = `Maks. ${maxSizeMb} MB`
      else if (next.length >= room) reason = `Maks. ${maxFiles} file`
      else reason = validate?.(f) ?? null
      if (reason) {
        onReject?.(f, reason)
        setLocalErr(`${f.name}: ${reason}`)
        continue
      }
      next.push({
        id: `${Date.now()}-${f.name}`,
        file: f,
        preview: f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined,
        progress: simulateProgress ? 0 : 100,
        status: simulateProgress ? "uploading" : "done",
      })
    }
    setItems((s) => (multiple ? [...s, ...next] : next))
    if (simulateProgress)
      next.forEach((it) => {
        let p = 0
        const t = setInterval(() => {
          p = Math.min(100, p + 8 + Math.random() * 14)
          setItems((s) =>
            s.map((x) =>
              x.id === it.id ? { ...x, progress: Math.round(p), status: p >= 100 ? "done" : "uploading" } : x,
            ),
          )
          if (p >= 100) clearInterval(t)
        }, 120)
      })
  }
  const remove = (id: string) =>
    setItems((s) => {
      const it = s.find((x) => x.id === id)
      if (it?.preview) URL.revokeObjectURL(it.preview)
      return s.filter((x) => x.id !== id)
    })
  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    add(e.dataTransfer.files)
  }
  const zone =
    "cursor-pointer transition-colors border-2 border-dashed " +
    (over
      ? "border-primary-500 bg-primary-50 dark:bg-primary-500/10"
      : "border-line-strong hover:border-primary-400 hover:bg-surface-2/60")

  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error ?? localErr}
      success={success}
      required={required}
      corner={corner ?? (maxFiles ? `${items.length}/${maxFiles}` : undefined)}
      className={className}
    >
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        onClick={() => ref.current?.click()}
        className={cn(
          zone,
          variant === "compact"
            ? "flex items-center gap-3 rounded-full px-4 py-2.5"
            : "flex flex-col items-center justify-center rounded-[var(--radius-card)] px-6 py-10 text-center",
        )}
      >
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300",
            variant === "compact" ? "size-9 [&>svg]:size-4" : "mb-3 size-14 [&>svg]:size-7",
          )}
        >
          {icon ?? <UploadCloud />}
        </span>
        <div className={variant === "compact" ? "flex-1 text-left" : ""}>
          <p className="text-sm font-semibold">{title ?? "Tarik & letakkan file di sini"}</p>
          <p className="text-xs text-fg-3">
            {description ?? (
              <>
                atau <span className="font-semibold text-primary-600 underline">pilih dari perangkat</span>
                {accept && ` · ${accept}`}
                {maxSizeMb && ` · maks ${maxSizeMb} MB`}
              </>
            )}
          </p>
        </div>
        <input
          ref={ref}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            add(e.target.files)
            e.target.value = ""
          }}
        />
      </div>
      {items.length > 0 && (
        <ul className="mt-2 flex flex-col gap-2">
          {items.map((it) => (
            <li key={it.id} className="flex items-center gap-3 rounded-2xl bg-surface-2/60 p-2.5 pr-3 text-sm">
              {it.preview ? (
                <img src={it.preview} alt="" className="size-11 rounded-xl object-cover" />
              ) : (
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-surface text-primary-500">
                  {it.file.type.startsWith("image/") ? (
                    <ImageIcon className="size-5" />
                  ) : (
                    <FileText className="size-5" />
                  )}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2">
                  <span className="truncate font-semibold">{it.file.name}</span>
                  <span className="shrink-0 text-xs text-fg-3">{fmt(it.file.size)}</span>
                </p>
                {it.status === "uploading" ? (
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full bg-brand-gradient transition-all"
                      style={{ width: `${it.progress}%` }}
                    />
                  </div>
                ) : (
                  <p
                    className={cn(
                      "mt-0.5 flex items-center gap-1 text-xs",
                      it.status === "done" ? "text-success-600" : "text-danger-600",
                    )}
                  >
                    {it.status === "done" ? (
                      <>
                        <CheckCircle2 className="size-3.5" />
                        Selesai
                      </>
                    ) : (
                      <>
                        <XCircle className="size-3.5" />
                        {it.error}
                      </>
                    )}
                  </p>
                )}
              </div>
              {it.status === "uploading" && <span className="text-xs font-bold text-fg-2">{it.progress}%</span>}
              <button
                type="button"
                aria-label="Hapus"
                onClick={(e) => {
                  e.stopPropagation()
                  remove(it.id)
                }}
                className="rounded-full p-1 text-fg-3 hover:bg-surface hover:text-danger-500"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Field>
  )
}
