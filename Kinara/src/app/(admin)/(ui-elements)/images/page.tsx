import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import ResponsiveImage from "@/components/ui/images/ResponsiveImage";
import ThreeColumnImageGrid from "@/components/ui/images/ThreeColumnImageGrid";
import TwoColumnImageGrid from "@/components/ui/images/TwoColumnImageGrid";

export const metadata: Metadata = { title: "Images" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Images" />
      <div className="space-y-6">
        <ComponentCard title="Gambar Responsif">
          <ResponsiveImage />
        </ComponentCard>
        <ComponentCard title="Grid 2 Kolom">
          <TwoColumnImageGrid />
        </ComponentCard>
        <ComponentCard title="Grid 3 Kolom">
          <ThreeColumnImageGrid />
        </ComponentCard>
      </div>
    </div>
  );
}
