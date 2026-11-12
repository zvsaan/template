import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import BillingView from "@/components/billing/BillingView";

export const metadata: Metadata = { title: "Billing" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Billing" />
      <BillingView />
    </div>
  );
}
