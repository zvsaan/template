import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import InvoiceList from "@/components/invoice/InvoiceList";

export const metadata: Metadata = { title: "Invoice" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Invoice" />
      <InvoiceList />
    </div>
  );
}
