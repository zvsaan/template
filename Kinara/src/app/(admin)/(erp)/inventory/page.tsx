import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import InventoryView from "@/components/products/InventoryView";

export const metadata: Metadata = { title: "Inventori" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Inventori" />
      <InventoryView />
    </div>
  );
}
