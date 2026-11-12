import React from "react";
import { AppLogo } from "./AppLogo";
import { Spinner } from "./Spinner";

export interface PageLoaderProps {
  label?: string;
  /** Menutup seluruh layar (mis. saat berpindah ke dashboard setelah login). */
  fullscreen?: boolean;
  className?: string;
}

/** Penanda memuat halaman: logo aplikasi + spinner. */
export const PageLoader: React.FC<PageLoaderProps> = ({ label, fullscreen = false, className = "" }) => {
  const isi = (
    <div className={`flex flex-col items-center gap-4 ${className}`} role="status" aria-live="polite">
      <AppLogo size="sm" iconOnly />
      <Spinner size="lg" />
      {label && <p className="text-sm font-semibold text-slate-500 dark:text-fg-muted">{label}</p>}
    </div>
  );

  if (!fullscreen) return isi;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-sm dark:bg-[#060b14]/85">
      {isi}
    </div>
  );
};
