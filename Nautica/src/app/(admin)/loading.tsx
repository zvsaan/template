import { Skeleton } from "@/components/ui/feedback"

/** Skeleton saat halaman admin sedang dimuat (Next.js Suspense boundary). */
export default function Loading() {
  return (
    <div className="animate-fade-up">
      <Skeleton className="mb-2 h-3 w-40" />
      <Skeleton className="mb-8 h-8 w-64" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-36 rounded-[var(--radius-card)]" />
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Skeleton className="h-80 rounded-[var(--radius-card)] xl:col-span-2" />
        <Skeleton className="h-80 rounded-[var(--radius-card)]" />
      </div>
    </div>
  )
}
