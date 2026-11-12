import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import Tooltip from "@/components/ui/tooltip/Tooltip";

export const metadata: Metadata = { title: "Tooltip" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Tooltip" />
      <ComponentCard title="Posisi" desc="top, bottom, left, right">
        <div className="flex flex-wrap items-center gap-4 py-6">
          <Tooltip content="Tooltip atas" placement="top"><Button variant="outline" size="sm">Atas</Button></Tooltip>
          <Tooltip content="Tooltip bawah" placement="bottom"><Button variant="outline" size="sm">Bawah</Button></Tooltip>
          <Tooltip content="Tooltip kiri" placement="left"><Button variant="outline" size="sm">Kiri</Button></Tooltip>
          <Tooltip content="Tooltip kanan" placement="right"><Button variant="outline" size="sm">Kanan</Button></Tooltip>
        </div>
      </ComponentCard>
    </div>
  );
}
