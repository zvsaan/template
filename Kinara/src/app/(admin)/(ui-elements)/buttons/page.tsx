import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ButtonsExample from "@/components/examples/ButtonsExample";

export const metadata: Metadata = { title: "Buttons" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Buttons" />
      <ButtonsExample />
    </div>
  );
}
