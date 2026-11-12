import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Badge from "@/components/ui/badge/Badge";

export const metadata: Metadata = { title: "Badge" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Badge" />
      <div className="space-y-6">
        <ComponentCard title="Light">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="light" color="primary">Primary</Badge>
            <Badge variant="light" color="secondary">Secondary</Badge>
            <Badge variant="light" color="success">Success</Badge>
            <Badge variant="light" color="error">Error</Badge>
            <Badge variant="light" color="warning">Warning</Badge>
            <Badge variant="light" color="info">Info</Badge>
            <Badge variant="light" color="emerald">Emerald</Badge>
            <Badge variant="light" color="neutral">Neutral</Badge>
          </div>
        </ComponentCard>
        <ComponentCard title="Solid">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="solid" color="primary">Primary</Badge>
            <Badge variant="solid" color="success">Success</Badge>
            <Badge variant="solid" color="error">Error</Badge>
            <Badge variant="solid" color="warning">Warning</Badge>
            <Badge variant="solid" color="info">Info</Badge>
          </div>
        </ComponentCard>
        <ComponentCard title="Outline">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="outline" color="primary">Primary</Badge>
            <Badge variant="outline" color="success">Success</Badge>
            <Badge variant="outline" color="error">Error</Badge>
            <Badge variant="outline" color="neutral">Neutral</Badge>
          </div>
        </ComponentCard>
        <ComponentCard title="Dot & Ukuran">
          <div className="flex flex-wrap items-center gap-3">
            <Badge dot color="success">Aktif</Badge>
            <Badge dot color="warning">Pending</Badge>
            <Badge dot color="error">Offline</Badge>
            <Badge size="sm" color="primary">Small</Badge>
            <Badge size="md" color="primary">Medium</Badge>
          </div>
        </ComponentCard>
      </div>
    </div>
  );
}
