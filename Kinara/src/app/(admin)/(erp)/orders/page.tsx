import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import OrderList from "@/components/sales/OrderList";

export const metadata: Metadata = { title: "Pesanan" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Pesanan" />
      <OrderList />
    </div>
  );
}
