"use client"

import type { ReactNode } from "react"
import { AlertTriangle, CheckCircle2, Info, Trash2 } from "lucide-react"

import { cn } from "@/lib/cn"
import { Button } from "../button/Button"
import { Modal } from "./Modal"

export type ConfirmTone = "danger" | "warning" | "info" | "success"

export interface ConfirmDialogProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void | Promise<void>
  title: ReactNode
  description?: ReactNode
  tone?: ConfirmTone
  confirmText?: string
  cancelText?: string
  loading?: boolean
  icon?: ReactNode
}

const toneCls: Record<
  ConfirmTone,
  { ring: string; icon: ReactNode; btn: "danger" | "primary" | "success" | "accent" }
> = {
  danger: { ring: "bg-danger-50 text-danger-600 dark:bg-danger-500/15", icon: <Trash2 />, btn: "danger" },
  warning: { ring: "bg-warning-50 text-warning-600 dark:bg-warning-500/15", icon: <AlertTriangle />, btn: "primary" },
  info: { ring: "bg-info-50 text-info-600 dark:bg-info-500/15", icon: <Info />, btn: "primary" },
  success: { ring: "bg-success-50 text-success-600 dark:bg-success-500/15", icon: <CheckCircle2 />, btn: "success" },
}

/** Dialog konfirmasi siap pakai (hapus, keluar, dsb). */
export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  tone = "danger",
  confirmText = "Ya, lanjutkan",
  cancelText = "Batal",
  loading,
  icon,
}: ConfirmDialogProps) {
  const t = toneCls[tone]
  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="flex flex-col items-center text-center">
        <span
          className={cn("mb-4 inline-flex size-16 items-center justify-center rounded-full [&>svg]:size-7", t.ring)}
        >
          {icon ?? t.icon}
        </span>
        <h2 className="text-lg font-bold">{title}</h2>
        {description && <p className="mt-1.5 text-sm text-fg-2">{description}</p>}
        <div className="mt-6 grid w-full grid-cols-2 gap-3">
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {cancelText}
          </Button>
          <Button variant={t.btn} isLoading={loading} onClick={() => void onConfirm()}>
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
