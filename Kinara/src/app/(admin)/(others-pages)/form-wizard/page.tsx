import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import FormWizardExample from "@/components/form/FormWizardExample";

export const metadata: Metadata = { title: "Form Wizard" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Form Wizard" />
      <FormWizardExample />
    </div>
  );
}
