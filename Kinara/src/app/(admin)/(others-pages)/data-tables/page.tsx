import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import DataTableExample from "@/components/tables/DataTableExample";

export const metadata: Metadata = { title: "Data Table" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Data Table" />
      <DataTableExample />
    </div>
  );
}
