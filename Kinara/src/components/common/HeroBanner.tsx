import type { ReactNode } from "react";

/**
 * Banner gradient brand: judul besar, deskripsi,
 * chip meta (role/tanggal), dan slot tombol aksi di kanan.
 */
export default function HeroBanner({
  title,
  description,
  meta,
  actions,
  icon,
}: {
  title: string;
  description?: string;
  meta?: ReactNode;
  actions?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <section className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-(--color-primary) via-(--color-primary-hover) to-(--color-secondary) p-6 text-white shadow-theme-md sm:p-8">
      <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/5" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          {icon && (
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 sm:flex">{icon}</span>
          )}
          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{title}</h1>
            {description && <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">{description}</p>}
            {meta && <div className="mt-4 flex flex-wrap items-center gap-2">{meta}</div>}
          </div>
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </section>
  );
}

export function HeroChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white ring-1 ring-inset ring-white/25">
      {children}
    </span>
  );
}
