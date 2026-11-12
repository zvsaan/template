import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Alert from "@/components/ui/alert/Alert";

export const metadata: Metadata = { title: "Alerts" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Alerts" />
      <div className="space-y-6">
        <ComponentCard title="Variants" desc="success, error, warning, info">
          <div className="space-y-3">
            <Alert variant="success" title="Berhasil!" message="Data berhasil disimpan." />
            <Alert variant="error" title="Gagal!" message="Terjadi kesalahan saat menyimpan data." />
            <Alert variant="warning" title="Perhatian" message="Langganan kamu akan berakhir dalam 3 hari." />
            <Alert variant="info" title="Info" message="Fitur baru sudah tersedia." />
          </div>
        </ComponentCard>
      </div>
    </div>
  );
}
