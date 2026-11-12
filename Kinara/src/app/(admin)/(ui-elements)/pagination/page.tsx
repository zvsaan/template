import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import PaginationExample from "@/components/examples/PaginationExample";

export const metadata: Metadata = { title: "Pagination" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Pagination" />
      <PaginationExample />
    </div>
  );
}
