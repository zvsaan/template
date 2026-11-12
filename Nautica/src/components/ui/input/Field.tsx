import type { ReactNode } from "react"
import { Info } from "lucide-react"

import { cn } from "@/lib/cn"
import { Tooltip } from "../overlay/Tooltip"

export interface FieldProps {
  label?: ReactNode
  /** Ikon (i) di sebelah label — muncul tooltip saat hover. */
  info?: ReactNode
  hint?: ReactNode
  error?: ReactNode
  /** Teks sukses (hijau) — mis. "Username tersedia". */
  success?: ReactNode
  required?: boolean
  /** Teks kecil di kanan label, mis. "Opsional" atau counter "12/200". */
  corner?: ReactNode
  htmlFor?: string
  className?: string
  children: ReactNode
}

/** Pembungkus label + info + hint/error/success; dipakai semua kontrol form. */
export function Field({
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
  htmlFor,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {(label || corner) && (
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={htmlFor} className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg">
            {label}
            {required && <span className="text-danger-500">*</span>}
            {info && (
              <Tooltip content={info} side="top">
                <span className="inline-flex cursor-help text-fg-3 hover:text-primary-500">
                  <Info className="size-3.5" />
                </span>
              </Tooltip>
            )}
          </label>
          {corner && <span className="text-xs text-fg-3">{corner}</span>}
        </div>
      )}
      {children}
      {error ? (
        <p className="text-xs font-medium text-danger-600">{error}</p>
      ) : success ? (
        <p className="text-xs font-medium text-success-600">{success}</p>
      ) : hint ? (
        <p className="text-xs text-fg-3">{hint}</p>
      ) : null}
    </div>
  )
}
