import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import CustomerList from "@/components/sales/CustomerList";

export const metadata: Metadata = { title: "Pelanggan" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Pelanggan" />
      <CustomerList />
    </div>
  );
}
