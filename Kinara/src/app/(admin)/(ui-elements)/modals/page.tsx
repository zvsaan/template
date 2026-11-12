import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ModalsExample from "@/components/examples/ModalsExample";

export const metadata: Metadata = { title: "Modals" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Modals" />
      <ModalsExample />
    </div>
  );
}
