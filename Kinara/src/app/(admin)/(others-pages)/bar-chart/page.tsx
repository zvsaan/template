import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import BarChart from "@/components/ui/chart/BarChart";
import { bulan, penjualanBulanan } from "@/data/charts";

export const metadata: Metadata = { title: "Bar Chart" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Bar Chart" />
      <div className="space-y-6">
        <ComponentCard title="Bar Chart" desc="Satu seri per bulan">
          <BarChart categories={bulan} series={[{ name: "Penjualan", data: penjualanBulanan }]} columnWidth="40%" height={300} />
        </ComponentCard>
        <ComponentCard title="Multi Series">
          <BarChart
            categories={["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"]}
            series={[
              { name: "Pelanggan Baru", data: [45, 52, 38, 65, 48, 72] },
              { name: "Berhenti", data: [12, 8, 15, 6, 10, 5] },
            ]}
            height={300}
          />
        </ComponentCard>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <ComponentCard title="Clean + Label Angka">
            <BarChart
              variant="clean"
              showDataLabels
              valueSuffix=" pesanan"
              categories={["Jakarta", "Bandung", "Surabaya", "Medan"]}
              series={[{ name: "Pesanan", data: [128, 96, 72, 44] }]}
              columnWidth="38%"
              height={280}
            />
          </ComponentCard>
          <ComponentCard title="Horizontal & Stacked">
            <BarChart
              horizontal
              stacked
              categories={["Q1", "Q2", "Q3", "Q4"]}
              series={[
                { name: "Online", data: [44, 55, 41, 64] },
                { name: "Offline", data: [13, 23, 20, 8] },
              ]}
              height={280}
            />
          </ComponentCard>
        </div>
      </div>
    </div>
  );
}
