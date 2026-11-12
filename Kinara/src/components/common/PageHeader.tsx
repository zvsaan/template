import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import PageBreadCrumb from "@/components/common/PageBreadCrumb";

type PageHeaderProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  badge?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  /** Navigasi balik sebagai link kecil di atas judul, bukan tombol di antara aksi. */
  onBack?: () => void;
  backLabel?: string;
  /** Aksi kecil berupa ikon di kanan judul (mis. edit), agar tidak memakan satu baris tombol di HP. */
  titleAction?: ReactNode;
  className?: string;
};

export default function PageHeader({
  title,
  description,
  icon,
  badge,
  meta,
  actions,
  onBack,
  backLabel = "Kembali",
  titleAction,
  className = "",
}: PageHeaderProps) {
  return (
    <>
      {/* Di HP judul + breadcrumb ini hanya mengulang judul header di bawahnya
          (tiga baris berisi nama yang sama), jadi baru tampil mulai tablet. */}
      <div className="hidden md:block">
        <PageBreadCrumb pageTitle={title} />
      </div>
      <header className={`mb-5 flex flex-col gap-4 border-b border-(--border-light) pb-5 lg:flex-row lg:items-end lg:justify-between ${className}`}>
        <div className="min-w-0">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mb-3 inline-flex items-center gap-2 text-sm text-(--text-caption) transition-colors hover:text-(--color-primary)"
            >
              <ArrowLeft className="h-4 w-4" />
              {backLabel}
            </button>
          )}
          <div className="flex min-w-0 items-start gap-3">
            {icon && (
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--color-primary-light) text-(--color-primary)">
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-(--text-heading) sm:text-2xl">{title}</h1>
                {badge}
              </div>
              {description && <p className="mt-1 max-w-3xl text-sm text-(--text-caption)">{description}</p>}
              {meta && <div className="mt-1 text-xs text-(--text-muted)">{meta}</div>}
            </div>
            {titleAction && <div className="ml-auto shrink-0">{titleAction}</div>}
          </div>
        </div>
        {actions && (
          // HP: dua tombol per baris, sisa ganjil melebar penuh, tinggi seragam bila label turun baris.
          // Berlaku juga untuk tombol yang dibungkus komponen (Export, Impor), jadi kirim tombolnya
          // sebagai fragment, jangan dibungkus <div> sendiri.
          <div className="flex w-full flex-wrap gap-2 sm:items-center lg:w-auto lg:shrink-0 lg:justify-end max-sm:*:flex-[1_1_calc(50%-0.25rem)] max-sm:[&_button]:h-full max-sm:[&_button]:w-full">
            {actions}
          </div>
        )}
      </header>
    </>
  );
}
