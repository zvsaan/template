import GridShape from "@/components/common/GridShape";
import Link from "next/link";
import React from "react";
import { Press_Start_2P } from "next/font/google";

const pixelFont = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
});

/** Tampilan 404 — dipakai oleh not-found.tsx dan halaman /error-404. */
export default function NotFoundView() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-(--surface-bg) px-6">
      <GridShape />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--color-primary)/[0.06] blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-[620px] text-center">
        <div className="relative inline-block">
          <h1
            className={`${pixelFont.className} select-none text-[clamp(64px,12vw,120px)] font-normal leading-none tracking-[-0.06em] text-(--text-heading)`}
          >
            404
          </h1>

          <div className="absolute bottom-[-10px] left-1/2 h-[5px] w-14 -translate-x-1/2 rounded-full bg-(--color-primary) sm:w-20" />
        </div>

        <div className="mt-14">
          <h2 className="text-xl font-bold tracking-[-0.03em] text-(--text-heading) sm:text-2xl">
            Halaman yang kamu cari
            <span className="text-(--color-primary)"> tidak ada.</span>
          </h2>
          <Link
            href="/"
            className="group mt-7 inline-flex items-center gap-2 border-b border-transparent pb-1 text-sm font-semibold text-(--text-heading) transition-all duration-300 hover:border-(--color-primary) hover:text-(--color-primary)"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>

            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}