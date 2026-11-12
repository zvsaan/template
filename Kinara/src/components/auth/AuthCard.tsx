import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

/** Kartu sederhana untuk halaman pemulihan akun (lupa/reset password). */
export default function AuthCard({
  title,
  description,
  children,
}: {
  title: string;
  description: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-(--surface-bg) px-5 py-10">
      <div className="w-full max-w-md rounded-[28px] border border-(--border-default) bg-(--surface-card) p-7 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-9">
        <p className="text-sm font-semibold text-(--color-primary)">{siteConfig.name}</p>
        <h1 className="mt-3 text-[26px] font-bold leading-tight tracking-[-0.03em] text-(--text-heading)">{title}</h1>
        <div className="mt-3 text-sm leading-6 text-(--text-caption)">{description}</div>
        <div className="mt-7">{children}</div>
      </div>
    </main>
  );
}
