"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, LayoutDashboard, Package, ShoppingBag, Users, Wallet } from "lucide-react";
import HeroBanner, { HeroChip } from "@/components/common/HeroBanner";
import MetricCard from "@/components/common/MetricCard";
import RowActions from "@/components/common/RowActions";
import ComponentCard from "@/components/common/ComponentCard";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import BarChart from "@/components/ui/chart/BarChart";
import ChartLegend from "@/components/ui/chart/ChartLegend";
import DonutChart from "@/components/ui/chart/DonutChart";
import LineChart from "@/components/ui/chart/LineChart";
import { CircularProgress, Progress } from "@/components/ui/progress/Progress";
import DataTable, { type Column } from "@/components/ui/table/DataTable";
import { useTheme } from "@/context/ThemeContext";
import { siteConfig } from "@/config/site";
import {
  demografi,
  kategoriPenjualan,
  ringkasan,
  target,
  tren,
} from "@/data/dashboard";
import { pesananLengkap, type PesananLengkap } from "@/data/orders";
import { warnaStatusPesanan } from "@/lib/status";
import { formatAngka, formatRupiah, formatRupiahRingkas, formatTanggal, namaBulan } from "@/lib/format";
import { warnaDaftarKategori } from "@/lib/warnaKategori";

/** "+12% dari bulan lalu"; null bila pembandingnya nol (persen tak bermakna). */
function selisih(kini: number, lalu: number) {
  if (lalu === 0) return null;
  const persen = Math.round(((kini - lalu) / lalu) * 100);
  return { teks: `${persen >= 0 ? "+" : ""}${persen}%`, naik: persen >= 0 };
}

export default function DashboardView() {
  const router = useRouter();
  const { theme } = useTheme();
  const { user } = siteConfig;

  const sPelanggan = selisih(ringkasan.pelanggan, ringkasan.pelangganBulanLalu);
  const sPesanan = selisih(ringkasan.pesananBulanIni, ringkasan.pesananBulanLalu);
  const sPendapatan = selisih(ringkasan.pendapatanBulanIni, ringkasan.pendapatanBulanLalu);
  const sProduk = selisih(ringkasan.produkAktif, ringkasan.produkAktifBulanLalu);

  const persenTarget = Math.min(100, Math.round((target.tercapai / target.nominal) * 100));
  const totalPelanggan = demografi.reduce((t, d) => t + d.pelanggan, 0);
  const totalTahun = tren.reduce((t, b) => ({ pesanan: t.pesanan + b.pesanan, pendapatan: t.pendapatan + b.pendapatan }), {
    pesanan: 0,
    pendapatan: 0,
  });
  const enamBulan = tren.slice(-6);

  const kolomPesanan: Column<PesananLengkap>[] = [
    {
      key: "id",
      header: "Pesanan",
      sortable: true,
      sortValue: (row) => row.id,
      accessor: (row) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-(--text-heading)">{row.produkUtama}</p>
          <p className="truncate text-xs text-(--text-caption)">
            {row.id} · {row.kanal}
          </p>
        </div>
      ),
    },
    { key: "pelanggan", header: "Pelanggan", sortable: true, sortValue: (row) => row.pelanggan.nama, accessor: (row) => row.pelanggan.nama },
    { key: "tanggal", header: "Tanggal", sortable: true, sortValue: (row) => row.tanggal, accessor: (row) => formatTanggal(row.tanggal) },
    {
      key: "total",
      header: "Total",
      align: "right",
      sortable: true,
      sortValue: (row) => row.total,
      accessor: (row) => (
        <div className="tabular-nums">
          <p className="font-medium">{formatRupiah(row.total)}</p>
          <p className="text-xs text-(--text-caption)">{row.jumlahItem} item</p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (row) => row.status,
      accessor: (row) => (
        <Badge color={warnaStatusPesanan[row.status]} variant="light">
          {row.status}
        </Badge>
      ),
    },
    {
      key: "aksi",
      header: "Aksi",
      align: "right",
      accessor: (row) => <RowActions onView={() => router.push(`/invoices/${row.invoice.nomor}`)} viewLabel="Lihat invoice" />,
    },
  ];

  return (
    <div className="w-full">
      <HeroBanner
        title={`${siteConfig.name} Dashboard`}
        description="Pantau penjualan, pesanan, pelanggan, dan target toko dalam satu layar."
        icon={<LayoutDashboard className="h-6 w-6" />}
        meta={
          <>
            <HeroChip>Masuk sebagai {user.name}</HeroChip>
            <HeroChip>Role: {user.role}</HeroChip>
            <HeroChip>{ringkasan.pesananBulanIni} pesanan bulan ini</HeroChip>
          </>
        }
        actions={
          <>
            <Button variant="outline" size="md" onClick={() => router.push("/orders")} className="border-white/40! bg-white/10! text-white!">
              Lihat Pesanan
            </Button>
            <Button
              variant="primary"
              size="md"
              endIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => router.push("/pos")}
              className="bg-white! text-(--color-primary)!"
            >
              Buka POS
            </Button>
          </>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Pelanggan"
          value={formatAngka(ringkasan.pelanggan)}
          caption="Total pelanggan terdaftar"
          icon={<Users className="h-5 w-5" />}
          tone="primary"
          trend={sPelanggan?.teks}
          trendTone={sPelanggan?.naik ? "up" : "down"}
          spark={[3020, 3110, 3190, 3260, 3340, 3407, ringkasan.pelanggan]}
        />
        <MetricCard
          label="Pesanan Bulan Ini"
          value={formatAngka(ringkasan.pesananBulanIni)}
          caption={`${formatAngka(totalTahun.pesanan)} pesanan dalam 12 bulan`}
          icon={<ShoppingBag className="h-5 w-5" />}
          tone="info"
          trend={sPesanan?.teks}
          trendTone={sPesanan?.naik ? "up" : "down"}
          spark={enamBulan.map((b) => b.pesanan)}
        />
        <MetricCard
          label="Pendapatan Bulan Ini"
          value={formatRupiah(ringkasan.pendapatanBulanIni)}
          caption="Dari pesanan yang dibayar"
          icon={<Wallet className="h-5 w-5" />}
          tone="success"
          valueTone="success"
          trend={sPendapatan?.teks}
          trendTone={sPendapatan?.naik ? "up" : "down"}
          spark={enamBulan.map((b) => b.pendapatan)}
        />
        <MetricCard
          label="Produk Aktif"
          value={formatAngka(ringkasan.produkAktif)}
          caption={`${ringkasan.produkStokMenipis} produk stok menipis/habis`}
          icon={<Package className="h-5 w-5" />}
          tone="warning"
          trend={sProduk?.teks}
          trendTone={sProduk?.naik ? "up" : "down"}
          spark={[9, 10, 11, 11, 12, ringkasan.produkAktifBulanLalu, ringkasan.produkAktif]}
        />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <ComponentCard title="Tren Penjualan" desc="Pendapatan 12 bulan terakhir" className="xl:col-span-2">
          <LineChart
            area
            smooth
            categories={tren.map((t) => namaBulan(t.bulan))}
            series={[{ name: "Pendapatan", data: tren.map((t) => t.pendapatan) }]}
            valueFormatter={formatRupiah}
            axisFormatter={formatRupiahRingkas}
            height={300}
          />
          <ChartLegend
            className="mt-2"
            align="center"
            items={[
              { label: "Total pendapatan 12 bulan", color: "var(--color-primary)", value: formatRupiah(totalTahun.pendapatan) },
            ]}
          />
        </ComponentCard>

        <ComponentCard title="Target Bulanan" desc="Pendapatan bulan ini terhadap target">
          <div className="flex flex-col items-center py-2">
            <CircularProgress value={persenTarget} size={180} strokeWidth={14} />
            <p className="mt-4 max-w-xs text-center text-sm text-(--text-caption)">
              Pendapatan hari ini {formatRupiah(target.hariIni)}. Kurang {formatRupiah(Math.max(0, target.nominal - target.tercapai))} lagi untuk mencapai target.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 rounded-xl bg-(--surface-muted) p-4">
            {[
              { label: "Target", value: target.nominal },
              { label: "Tercapai", value: target.tercapai },
              { label: "Hari Ini", value: target.hariIni },
            ].map((r) => (
              <div key={r.label} className="text-center">
                <p className="text-xs text-(--text-caption)">{r.label}</p>
                <p className="mt-1 text-sm font-semibold tabular-nums text-(--text-heading)">{formatRupiahRingkas(r.value)}</p>
              </div>
            ))}
          </div>
        </ComponentCard>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <ComponentCard title="Pesanan per Bulan" desc="Jumlah pesanan masuk 12 bulan terakhir">
          <BarChart
            categories={tren.map((t) => namaBulan(t.bulan).split(" ")[0])}
            series={[{ name: "Pesanan", data: tren.map((t) => t.pesanan) }]}
            columnWidth="45%"
            height={280}
          />
        </ComponentCard>

        <ComponentCard title="Penjualan per Kategori" desc="Gabungan 12 bulan terakhir">
          <DonutChart
            labels={kategoriPenjualan.map((k) => k.kategori)}
            series={kategoriPenjualan.map((k) => k.jumlah)}
            colors={warnaDaftarKategori(kategoriPenjualan, theme === "dark")}
            valueFormatter={formatRupiah}
            totalFormatter={formatRupiahRingkas}
            height={320}
          />
        </ComponentCard>

        <ComponentCard title="Demografi Pelanggan" desc="Sebaran pelanggan per wilayah">
          <div className="space-y-5">
            {demografi.map((d) => {
              const persen = Math.round((d.pelanggan / totalPelanggan) * 100);
              return (
                <div key={d.wilayah}>
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                    <span className="font-medium text-(--text-heading)">{d.wilayah}</span>
                    <span className="tabular-nums text-(--text-caption)">
                      {formatAngka(d.pelanggan)} · {persen}%
                    </span>
                  </div>
                  <Progress value={persen} size="sm" />
                </div>
              );
            })}
          </div>
        </ComponentCard>
      </div>

      <ComponentCard title="Pesanan Terbaru" desc="8 pesanan terakhir. Buka menu Pesanan untuk daftar lengkapnya.">
        <DataTable
          rowKey={(row) => row.id}
          data={pesananLengkap.slice(0, 8)}
          columns={kolomPesanan}
          searchable
          searchPlaceholder="Cari produk, pelanggan, atau nomor pesanan..."
          getSearchText={(row) => `${row.id} ${row.produkUtama} ${row.pelanggan.nama} ${row.status}`}
          showRowNumber
          rowNumberHeader="NO"
          striped
        />
      </ComponentCard>
    </div>
  );
}
