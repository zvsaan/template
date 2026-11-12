import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import DonutChart from "@/components/ui/chart/DonutChart";
import RadarChart from "@/components/ui/chart/RadarChart";

export const metadata: Metadata = { title: "Grafik Lainnya" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Grafik Lainnya" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ComponentCard title="Donut Chart" desc="Distribusi kategori">
          <DonutChart labels={["Elektronik", "Pakaian", "Aksesoris", "Lainnya"]} series={[540, 420, 180, 107]} height={320} />
        </ComponentCard>
        <ComponentCard title="Pie Chart">
          <DonutChart type="pie" labels={["Organik", "Iklan", "Referal", "Sosial"]} series={[44, 25, 18, 13]} height={320} />
        </ComponentCard>
        <ComponentCard title="Radar Chart" desc="Perbandingan profil performa">
          <RadarChart
            categories={["Kecepatan", "Kualitas", "Harga", "Layanan", "Fitur"]}
            series={[
              { name: "Produk A", data: [80, 65, 70, 85, 60] },
              { name: "Produk B", data: [60, 80, 75, 70, 85] },
            ]}
            height={340}
          />
        </ComponentCard>
      </div>
    </div>
  );
}
