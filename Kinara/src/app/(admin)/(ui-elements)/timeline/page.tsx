import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Stepper from "@/components/ui/stepper/Stepper";
import Timeline from "@/components/ui/timeline/Timeline";

export const metadata: Metadata = { title: "Timeline" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Timeline" />
      <div className="space-y-6">
        <ComponentCard title="Activity Log" desc="Cocok untuk audit log / riwayat aktivitas">
          <Timeline
            items={[
              { title: "Pesanan dibuat", description: "Andi Wijaya membuat pesanan ORD-1001", time: "10:32", color: "emerald", badge: "Baru" },
              { title: "Pembayaran diterima", description: "Transfer bank Rp 23.990.000", time: "10:15", color: "primary" },
              { title: "Pesanan dikemas", description: "Gudang Jakarta", time: "09:48", color: "info" },
              { title: "Pengiriman tertunda", description: "Cuaca buruk di rute pengiriman", time: "08:20", color: "warning" },
            ]}
          />
        </ComponentCard>
        <ComponentCard title="Stepper Horizontal">
          <Stepper
            currentStep={2}
            steps={[
              { label: "Akun", description: "Info dasar" },
              { label: "Profil", description: "Data diri" },
              { label: "Pembayaran", description: "Metode bayar" },
              { label: "Selesai", description: "Konfirmasi" },
            ]}
          />
        </ComponentCard>
        <ComponentCard title="Stepper Vertikal">
          <Stepper
            orientation="vertical"
            currentStep={1}
            steps={[
              { label: "Pesanan diterima", description: "Menunggu konfirmasi penjual" },
              { label: "Dikemas", description: "Pesanan sedang disiapkan" },
              { label: "Dikirim", description: "Dalam perjalanan" },
            ]}
          />
        </ComponentCard>
      </div>
    </div>
  );
}
