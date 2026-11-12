import { Section } from "@/components/common/Panel"
import { DataLoadingState, EmptyState, PageLoader, Skeleton, Spinner } from "@/components/ui"

export function SkeletonDemo() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Skeleton">
        <div className="flex items-center gap-4">
          <Skeleton variant="circle" width={48} height={48} />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="90%" />
          </div>
        </div>
        <Skeleton variant="rect" height={120} className="mt-4" />
      </Section>
      <Section title="Memuat Tabel">
        <DataLoadingState rows={4} />
      </Section>
      <Section title="Spinner & Page Loader">
        <div className="flex items-center gap-6">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
          <Spinner size="xl" />
        </div>
        <div className="mt-6 flex justify-center">
          <PageLoader label="Memuat halaman..." />
        </div>
      </Section>
      <Section title="State Kosong">
        <EmptyState title="Belum ada data" description="Tambahkan data pertama untuk mulai." />
      </Section>
    </div>
  )
}
