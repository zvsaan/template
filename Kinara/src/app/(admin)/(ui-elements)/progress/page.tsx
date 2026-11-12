import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ProgressExample from "@/components/examples/ProgressExample";

export const metadata: Metadata = { title: "Progress" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Progress" />
      <ProgressExample />
    </div>
  );
}
