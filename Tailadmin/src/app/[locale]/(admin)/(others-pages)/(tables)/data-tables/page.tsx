import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import DataTable from "@/components/tables/DataTable";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Next.js Data Table | TailAdmin - Next.js Dashboard Template",
  description:
    "Data table with search, filters, sorting, bulk actions, and CRUD modal for TailAdmin",
};

export default function DataTables() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Data Table" />
      <Suspense>
        <DataTable />
      </Suspense>
    </div>
  );
}
