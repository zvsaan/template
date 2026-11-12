import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";

export const metadata: Metadata = { title: "Halaman Kosong" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Halaman Kosong" />
      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/3 xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[630px] text-center">
          <h3 className="mb-4 text-theme-xl font-semibold text-gray-800 dark:text-white/90 sm:text-2xl">Judul Kartu</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
            Mulai bangun halamanmu dari sini. Salin folder ini, ganti judul dan isinya, lalu daftarkan di
            <code className="mx-1 rounded bg-(--surface-muted) px-1.5 py-0.5 text-xs">src/config/navigation.tsx</code>
            agar muncul di sidebar.
          </p>
        </div>
      </div>
    </div>
  );
}
