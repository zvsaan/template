import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import BasicTableOne from "@/components/tables/BasicTableOne";

export const metadata: Metadata = { title: "Tabel Dasar" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Tabel Dasar" />
      <div className="space-y-6">
        <ComponentCard title="Tabel Dasar 1">
          <BasicTableOne />
        </ComponentCard>
      </div>
    </div>
  );
}
