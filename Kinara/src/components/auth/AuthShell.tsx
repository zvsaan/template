import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

/**
 * Kerangka halaman Masuk/Daftar: panel brand di kiri (desktop) dan formulir
 * di kanan. Di layar kecil hanya formulir yang tampil.
 */
export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-(--surface-bg) transition-colors">
      <div className="min-h-screen p-0 lg:p-5">
        <div className="relative min-h-screen overflow-hidden bg-(--surface-card) lg:min-h-[calc(100vh-2.5rem)] lg:rounded-[28px] lg:border lg:border-(--border-default) lg:shadow-[0_20px_60px_rgba(15,23,42,0.10)] dark:lg:shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
          <section
            className="relative hidden min-h-screen overflow-hidden bg-(--color-primary) lg:absolute lg:inset-y-0 lg:left-0 lg:block lg:w-[52%]"
            aria-label={siteConfig.name}
          >
            <div className="absolute inset-0 bg-linear-to-br from-(--color-primary) via-(--color-primary) to-(--color-secondary)" />
            <div className="absolute -right-52.5 -top-62.5 h-150 w-150 rounded-full border-85 border-white/3.5" />
            <div className="absolute -right-30 -top-40 h-107.5 w-107.5 rounded-full border border-white/4.5" />
            <div className="absolute -bottom-65 -left-42.5 h-125 w-125 rounded-full bg-white/3.5" />
            <div className="absolute -bottom-50 -left-27.5 h-90 w-90 rounded-full border border-white/5" />
            <div className="absolute left-[30%] top-[25%] h-87.5 w-87.5 rounded-full bg-white/2.5 blur-3xl" />

            <div className="relative z-30 flex min-h-screen flex-col p-12 xl:p-16">
              <div className="mb-auto mt-auto max-w-120">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/55">{siteConfig.name}</p>
                <h2 className="mt-6 text-[44px] font-bold leading-[1.04] tracking-[-0.04em] text-white xl:text-[56px]">
                  Kelola data.
                  <br />
                  Pantau performa.
                  <br />
                  Ambil keputusan.
                </h2>
                <p className="mt-7 max-w-92.5 text-[15px] leading-7 text-white/65">{siteConfig.description}</p>
                <div className="mt-9 flex items-center gap-3">
                  <div className="h-0.75 w-10 rounded-full bg-white/75" />
                  <div className="h-0.75 w-3 rounded-full bg-white/25" />
                  <div className="h-0.75 w-3 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
          </section>

          <section className="relative z-40 flex min-h-screen items-center justify-center bg-(--surface-card) px-5 py-8 sm:px-8 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[48%] lg:px-14 xl:px-20">
            <div className="w-full max-w-82.5 sm:max-w-100 lg:max-w-112.5">{children}</div>
          </section>
        </div>
      </div>
    </main>
  );
}

/** Kelas input & tombol yang dipakai bersama semua halaman autentikasi. */
export const authInputClass =
  "h-12.5 w-full rounded-[14px] border border-(--border-default) bg-(--surface-muted) pl-12 pr-4 text-sm text-(--text-heading) outline-none transition-all placeholder:text-(--text-muted) hover:border-(--text-muted) focus:border-(--color-primary) focus:bg-(--surface-card) focus:ring-4 focus:ring-(--color-primary)/10 sm:h-13.5";

export const authButtonClass =
  "group flex h-12.5 w-full items-center justify-center gap-3 rounded-[14px] bg-(--color-primary) text-sm font-semibold text-(--color-primary-text) shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-px hover:bg-(--color-primary-hover) hover:shadow-[0_12px_26px_rgba(0,0,0,0.12)] focus:outline-none focus:ring-4 focus:ring-(--color-primary)/15 disabled:cursor-wait disabled:opacity-65 sm:h-13.5";
