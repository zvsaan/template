import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import InvoiceForm from "@/components/invoice/InvoiceForm";

export const metadata: Metadata = { title: "Buat Invoice" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Buat Invoice" />
      <InvoiceForm />
    </div>
  );
}
