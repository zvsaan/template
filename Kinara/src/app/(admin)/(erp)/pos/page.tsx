import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import PosView from "@/components/pos/PosView";

export const metadata: Metadata = { title: "Point of Sale" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Point of Sale" />
      <PosView />
    </div>
  );
}
