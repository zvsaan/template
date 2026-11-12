import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import EmptyState from "@/components/ui/feedback/EmptyState";
import Skeleton from "@/components/ui/feedback/Skeleton";
import Spinner from "@/components/ui/feedback/Spinner";

export const metadata: Metadata = { title: "Loading & Empty" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Loading & Empty" />
      <div className="space-y-6">
        <ComponentCard title="Skeleton">
          <div className="flex items-center gap-4">
            <Skeleton variant="circle" width={48} height={48} />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="90%" />
            </div>
          </div>
          <Skeleton className="h-24 w-full" />
        </ComponentCard>
        <ComponentCard title="Spinner">
          <div className="flex items-center gap-4">
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
          </div>
        </ComponentCard>
        <ComponentCard title="Empty State">
          <EmptyState
            title="Belum ada data"
            description="Tambahkan data pertama untuk mulai mengelola."
            action={<Button size="sm">+ Tambah Data</Button>}
          />
        </ComponentCard>
      </div>
    </div>
  );
}
