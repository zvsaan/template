import { PageLoader } from "@/components/ui"

/** Ditampilkan Next selagi halaman berikutnya disiapkan. */
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center">
      <PageLoader label="Memuat halaman..." />
    </div>
  )
}
