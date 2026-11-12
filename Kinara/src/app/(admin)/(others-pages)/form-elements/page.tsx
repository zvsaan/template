import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FormElementsExample from "@/components/form/FormElementsExample";

export const metadata: Metadata = { title: "Elemen Form" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Elemen Form" />
      <FormElementsExample />
    </div>
  );
}
