import React from "react";
import { AlertCircle, Inbox } from "lucide-react";
import { Button } from "./Button";
import { Skeleton } from "./Skeleton";

export const EmptyState: React.FC<{ title?: string; description?: string; action?: React.ReactNode; compact?: boolean }> = ({
  title = "Belum ada data",
  description = "Data akan muncul di sini setelah tersedia.",
  action,
  compact = false,
}) => (
  <div className={`flex flex-col items-center justify-center text-center ${compact ? "px-4 py-7" : "px-6 py-12"}`}>
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-surface-hover dark:text-fg-muted"><Inbox className="h-5 w-5" /></span>
    <h3 className="mt-3 text-sm font-bold text-slate-800 dark:text-fg">{title}</h3>
    <p className="mt-1 max-w-sm text-xs font-normal leading-relaxed text-slate-500 dark:text-fg-muted">{description}</p>
    {action ? <div className="mt-4">{action}</div> : null}
  </div>
);

export const InlineErrorState: React.FC<{ message?: string; onRetry?: () => void }> = ({ message = "Data gagal dimuat.", onRetry }) => (
  <div role="alert" className="flex flex-col items-center justify-center px-6 py-10 text-center">
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-rose-500 dark:bg-rose-500/10"><AlertCircle className="h-5 w-5" /></span>
    <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-fg-secondary">{message}</p>
    {onRetry ? <Button size="sm" variant="secondary" className="mt-4" onClick={onRetry}>Coba Lagi</Button> : null}
  </div>
);

export const DataLoadingState: React.FC<{ rows?: number }> = ({ rows = 4 }) => (
  <div aria-label="Memuat data" aria-busy="true" className="space-y-3 p-4">
    {Array.from({ length: rows }).map((_, index) => <Skeleton key={index} variant="rect" height={64} className="rounded-xl" />)}
  </div>
);
