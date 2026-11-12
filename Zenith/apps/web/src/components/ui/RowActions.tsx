"use client";
import React from "react";
import { MoreVertical } from "lucide-react";
import { Dropdown, type DropdownItem } from "./Dropdown";
import { Tooltip } from "./Tooltip";

/** Batas jumlah aksi sebelum tombolnya dilipat ke menu titik tiga.
 *  Sampai 3 aksi lebih enak ditampilkan langsung: hemat satu klik, dan target
 *  kliknya lebih besar — penting karena pemakai aplikasi ini bukan orang muda.
 *  Baru dari 4 aksi ke atas kolomnya jadi terlalu ramai, sehingga dilipat. */
export const INLINE_ACTION_LIMIT = 3;

export interface RowActionsProps {
  items: DropdownItem[];
  /** Label untuk pembaca layar pada tombol titik tiga. */
  menuLabel?: string;
}

/** Kolom aksi pada tabel. Menampilkan ikon berjajar kalau aksinya sedikit, dan
 *  otomatis berubah jadi menu titik tiga begitu aksinya bertambah banyak — jadi
 *  aturannya cukup ditulis sekali di sini, tidak diputuskan ulang tiap tabel. */
export const RowActions: React.FC<RowActionsProps> = ({ items, menuLabel = "Aksi lainnya" }) => {
  const visible = items;
  if (visible.length === 0) return null;

  if (visible.length > INLINE_ACTION_LIMIT) {
    return (
      <Dropdown
        trigger={
          <button
            type="button"
            aria-label={menuLabel}
            className="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-fg-muted dark:hover:bg-surface-hover"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
        }
        items={visible}
      />
    );
  }

  return (
    <div className="flex items-center justify-end gap-0.5">
      {visible.map((item) => {
        const Icon = item.icon;
        const button = (
          <button
            type="button"
            onClick={item.onClick}
            disabled={item.disabled}
            aria-label={item.label}
            className={`rounded-lg p-1.5 transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              item.danger
                ? "text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-fg-muted dark:hover:bg-surface-hover dark:hover:text-fg"
            } ${item.disabled ? "" : "cursor-pointer"}`}
          >
            {Icon ? <Icon className="h-4 w-4" /> : <span className="text-xs">{item.label}</span>}
          </button>
        );
        // Ikon tanpa teks perlu keterangan saat disorot; kalau tombolnya nonaktif
        // tooltip dilewati karena elemen disabled tidak memancarkan event mouse.
        return item.disabled ? (
          <React.Fragment key={item.label}>{button}</React.Fragment>
        ) : (
          <Tooltip key={item.label} content={item.label}>
            {button}
          </Tooltip>
        );
      })}
    </div>
  );
};
