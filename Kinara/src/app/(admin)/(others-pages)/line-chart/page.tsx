import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import LineChart from "@/components/ui/chart/LineChart";
import { bulan, statistik } from "@/data/charts";

export const metadata: Metadata = { title: "Line Chart" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Line Chart" />
      <div className="space-y-6">
        <ComponentCard title="Area Chart" desc="Dua seri dengan area gradien">
          <LineChart
            area
            categories={bulan}
            series={[
              { name: "Penjualan", data: statistik.penjualan },
              { name: "Pendapatan", data: statistik.pendapatan },
            ]}
            height={320}
          />
        </ComponentCard>
        <ComponentCard title="Line Chart" desc="Garis tanpa area">
          <LineChart
            categories={["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]}
            series={[{ name: "Pengunjung", data: [120, 145, 132, 167, 189, 210, 95] }]}
            height={300}
          />
        </ComponentCard>
      </div>
    </div>
  );
}
