import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import DrawerExample from "@/components/examples/DrawerExample";

export const metadata: Metadata = { title: "Drawer" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Drawer" />
      <DrawerExample />
    </div>
  );
}
