"use client";

import { Eye, KeyRound, Pencil, Share2, Trash2 } from "lucide-react";
import Tooltip from "@/components/ui/tooltip/Tooltip";

const baseBtn =
  "inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/**
 * Kolom AKSI baku untuk semua DataTable: ikon Lihat / Edit (Pencil) /
 * Reset Password (KeyRound) / Hapus (Trash2) dari lucide-react, sama
 * seperti contoh di /ui-kit.
 */
export default function RowActions({
  onView,
  onShare,
  sedangDibagikan = false,
  onEdit,
  onResetPassword,
  onDelete,
  disabled = false,
  viewLabel = "Lihat detail",
  shareLabel = "Bagikan",
  editLabel = "Edit",
  resetPasswordLabel = "Reset password",
  deleteLabel = "Hapus",
}: {
  onView?: () => void;
  /** Membagikan tautan (mis. dokumen ke WhatsApp). */
  onShare?: () => void;
  /** Tombol bagikan berwarna hijau bila tautannya sedang aktif. */
  sedangDibagikan?: boolean;
  onEdit?: () => void;
  onResetPassword?: () => void;
  onDelete?: () => void;
  disabled?: boolean;
  viewLabel?: string;
  shareLabel?: string;
  editLabel?: string;
  resetPasswordLabel?: string;
  deleteLabel?: string;
}) {
  return (
    <div className="flex items-center justify-end gap-1.5" onClick={(event) => event.stopPropagation()}>
      {onView && (
        <Tooltip content={viewLabel}>
          <button
            type="button"
            aria-label={viewLabel}
            onClick={onView}
            className={`${baseBtn} border-(--border-default) text-(--text-caption) hover:border-(--color-primary) hover:text-(--color-primary)`}
          >
            <Eye className="h-4 w-4" />
          </button>
        </Tooltip>
      )}
      {onShare && (
        <Tooltip content={sedangDibagikan ? `${shareLabel} (tautan aktif)` : shareLabel}>
          <button
            type="button"
            aria-label={shareLabel}
            onClick={onShare}
            className={`${baseBtn} ${
              sedangDibagikan
                ? "border-emerald-300 bg-emerald-50 text-emerald-600 hover:border-emerald-500 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400"
                : "border-(--border-default) text-(--text-caption) hover:border-emerald-400 hover:text-emerald-600"
            }`}
          >
            <Share2 className="h-4 w-4" />
          </button>
        </Tooltip>
      )}
      {onEdit && (
        <Tooltip content={editLabel}>
          <button
            type="button"
            aria-label={editLabel}
            disabled={disabled}
            onClick={onEdit}
            className={`${baseBtn} border-(--border-default) text-(--text-caption) hover:border-(--color-primary) hover:text-(--color-primary)`}
          >
            <Pencil className="h-4 w-4" />
          </button>
        </Tooltip>
      )}
      {onResetPassword && (
        <Tooltip content={resetPasswordLabel}>
          <button
            type="button"
            aria-label={resetPasswordLabel}
            disabled={disabled}
            onClick={onResetPassword}
            className={`${baseBtn} border-(--border-default) text-(--text-caption) hover:border-amber-400 hover:text-amber-500`}
          >
            <KeyRound className="h-4 w-4" />
          </button>
        </Tooltip>
      )}
      {onDelete && (
        <Tooltip content={deleteLabel}>
          <button
            type="button"
            aria-label={deleteLabel}
            disabled={disabled}
            onClick={onDelete}
            className={`${baseBtn} border-red-200 text-red-500 hover:border-red-400 hover:bg-red-50 dark:border-red-500/30 dark:hover:bg-red-500/10`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
