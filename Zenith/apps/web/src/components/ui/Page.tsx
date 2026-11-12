import React from "react";
import { Breadcrumb, type BreadcrumbItem } from "./Breadcrumb";

export interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: "narrow" | "default" | "wide";
}

const WIDTH_CLASSES: Record<NonNullable<PageContainerProps["width"]>, string> = {
  narrow: "max-w-3xl",
  default: "max-w-5xl",
  wide: "max-w-7xl",
};

export const PageContainer: React.FC<PageContainerProps> = ({
  width = "wide",
  className = "",
  children,
  ...props
}) => (
  <div className={`w-full mx-auto space-y-6 ${WIDTH_CLASSES[width]} ${className}`} {...props}>
    {children}
  </div>
);

export interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
  /** Disisipkan di kiri judul — tempat tombol Kembali, mengikuti kop formulir
   *  Kas Keluar. Tombol pulang selalu di kiri supaya letaknya tidak berpindah
   *  antar halaman dan tidak berebut tempat dengan tombol aksi di kanan. */
  leading?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, breadcrumbs, actions, leading, className = "" }) => (
  <div className={`space-y-4 ${className}`}>
    {breadcrumbs?.length ? <Breadcrumb items={breadcrumbs} /> : null}
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 items-start gap-3">
        {leading ? <div className="flex-shrink-0">{leading}</div> : null}
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-fg tracking-tight leading-tight">
            {title}
          </h1>
          {description ? (
            <p className="mt-1.5 max-w-3xl text-sm font-normal leading-relaxed text-slate-600 dark:text-fg-muted">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2 sm:flex-shrink-0">{actions}</div> : null}
    </div>
  </div>
);
