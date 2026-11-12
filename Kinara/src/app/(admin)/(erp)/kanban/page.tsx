import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import KanbanBoard from "@/components/kanban/KanbanBoard";

export const metadata: Metadata = { title: "Task Kanban" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Task Kanban" />
      <KanbanBoard />
    </div>
  );
}
