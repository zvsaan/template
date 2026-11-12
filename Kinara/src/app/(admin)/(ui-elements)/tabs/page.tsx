import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import TabsExample from "@/components/examples/TabsExample";

export const metadata: Metadata = { title: "Tabs" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Tabs" />
      <TabsExample />
    </div>
  );
}
