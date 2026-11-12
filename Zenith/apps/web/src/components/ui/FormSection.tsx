import React from "react";

export interface FormSectionProps {
  title: string;
  description?: string;
  /** Ditaruh di kanan judul, mis. tombol bantu. */
  actions?: React.ReactNode;
  children: React.ReactNode;
}

/** Satu bagian di dalam formulir.
 *
 *  Bagian formulir dulu masing-masing berupa kartu terpisah, sehingga satu
 *  halaman terlihat seperti beberapa kotak melayang dengan jarak terputus-putus
 *  — berbeda sendiri dari halaman daftar yang cuma satu kartu. Sekarang semuanya
 *  berada di dalam SATU kartu dan hanya dipisahkan garis, jadi halaman terbaca
 *  sebagai satu lembar isian yang utuh. */
export const FormSection: React.FC<FormSectionProps> = ({ title, description, actions, children }) => (
  <section className="border-b border-slate-200/70 px-5 py-6 last:border-b-0 sm:px-6 dark:border-line">
    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h2 className="text-base font-bold text-slate-900 dark:text-fg">{title}</h2>
        {description && <p className="mt-1 text-xs text-slate-500 dark:text-fg-muted">{description}</p>}
      </div>
      {actions}
    </div>
    {children}
  </section>
);

/** Kartu pembungkus seluruh bagian formulir. Paddingnya sengaja nol: yang
 *  mengatur jarak adalah tiap bagian, supaya garis pemisahnya menyentuh kedua
 *  tepi kartu. */
export const FormCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-xs backdrop-blur-sm dark:border-line dark:bg-surface ${className}`}>
    {children}
  </div>
);
