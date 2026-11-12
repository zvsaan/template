import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import TransactionList from "@/components/sales/TransactionList";

export const metadata: Metadata = { title: "Transaksi" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Transaksi" />
      <TransactionList />
    </div>
  );
}
