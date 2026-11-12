import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import NotificationsExample from "@/components/examples/NotificationsExample";

export const metadata: Metadata = { title: "Notifikasi & Toast" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Notifikasi & Toast" />
      <NotificationsExample />
    </div>
  );
}
