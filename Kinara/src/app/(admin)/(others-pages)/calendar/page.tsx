import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Calendar from "@/components/calendar/CalendarLoader";

export const metadata: Metadata = { title: "Kalender" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Kalender" />
      <Calendar />
    </div>
  );
}
