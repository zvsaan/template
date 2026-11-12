"use client"

import { ArrowDownRight, ArrowUpRight, Box, MoreHorizontal, Users } from "lucide-react"

import { AppShell } from "@/components/layout"
import { AreaChartCard, BarChartCard, DonutChart, Gauge } from "@/components/ui/charts"
import {
  Avatar,
  Badge,
  Card,
  DataTable,
  Dropdown,
  IconButton,
  Progress,
  StatCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui"
import {
  customerCountries as countries,
  monthlySales as sales,
  monthlyStats as stats,
  recentOrders as orders,
} from "@/data/sales"

const statusTone = { Terkirim: "success", Pending: "warning", Dibatalkan: "danger" } as const

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard Ecommerce" crumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Ecommerce" }]}>
      <div className="grid gap-6 xl:grid-cols-12">
        <div className="flex flex-col gap-6 xl:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <StatCard label="Pelanggan" value="3.782" delta={11.01} icon={<Users />} />
            <StatCard label="Pesanan" value="5.359" delta={-9.05} icon={<Box />} />
          </div>
          <Card padding="lg">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Penjualan Bulanan</h3>
              <Dropdown
                trigger={
                  <IconButton aria-label="Opsi" variant="ghost" size="sm">
                    <MoreHorizontal />
                  </IconButton>
                }
                items={[{ label: "Lihat detail" }, { label: "Ekspor" }]}
              />
            </div>
            <BarChartCard data={sales} xKey="bulan" series={[{ key: "penjualan", name: "Penjualan" }]} height={220} />
          </Card>
        </div>

        <Card padding="none" className="xl:col-span-5">
          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold">Target Bulanan</h3>
                <p className="text-sm text-fg-3">Target yang kamu tetapkan tiap bulan</p>
              </div>
              <IconButton aria-label="Opsi" variant="ghost" size="sm">
                <MoreHorizontal />
              </IconButton>
            </div>
            <Gauge value={75.55} size={300} className="mt-6">
              <span className="text-4xl font-bold">75.55%</span>
              <Badge tone="success" className="mt-2">
                +10%
              </Badge>
            </Gauge>
            <p className="mt-6 text-center text-sm text-fg-2">
              Kamu menghasilkan <b className="text-fg">Rp 3.287.000</b> hari ini, lebih tinggi dari bulan lalu.
              Pertahankan!
            </p>
          </div>
          <div className="grid grid-cols-3 divide-x divide-line border-t border-line bg-surface-2/50 px-4 py-4 text-center">
            {[
              ["Target", "Rp 20jt", false],
              ["Pendapatan", "Rp 20jt", true],
              ["Hari ini", "Rp 20jt", true],
            ].map(([l, v, up]) => (
              <div key={l as string}>
                <p className="text-xs text-fg-3">{l}</p>
                <p className="mt-1 flex items-center justify-center gap-1 text-sm font-semibold">
                  {v}
                  {up ? (
                    <ArrowUpRight className="size-4 text-success-500" />
                  ) : (
                    <ArrowDownRight className="size-4 text-danger-500" />
                  )}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg" className="xl:col-span-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">Statistik</h3>
              <p className="text-sm text-fg-3">Penjualan vs pendapatan sepanjang tahun</p>
            </div>
            <Tabs defaultValue="bulan" variant="pill">
              <TabsList>
                <TabsTrigger value="bulan">Bulanan</TabsTrigger>
                <TabsTrigger value="kuartal">Kuartal</TabsTrigger>
                <TabsTrigger value="tahun">Tahunan</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <AreaChartCard
            data={stats}
            xKey="bulan"
            series={[
              { key: "penjualan", name: "Penjualan" },
              { key: "pendapatan", name: "Pendapatan", color: "#22c8ff" },
            ]}
            height={300}
          />
        </Card>

        <Card padding="lg" className="xl:col-span-5">
          <h3 className="text-lg font-semibold">Demografi Pelanggan</h3>
          <p className="mb-5 text-sm text-fg-3">Jumlah pelanggan berdasarkan negara</p>
          <div className="mb-6">
            <DonutChart
              data={countries.map((c) => ({ name: c.name, value: c.value }))}
              size={170}
              centerLabel={
                <>
                  <p className="text-2xl font-bold">114</p>
                  <p className="text-xs text-fg-3">Pelanggan</p>
                </>
              }
            />
          </div>
          <div className="flex flex-col gap-4">
            {countries.map((c) => (
              <div key={c.name} className="flex items-center gap-3">
                <span className="text-2xl">{c.flag}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-xs text-fg-3">{c.value} pelanggan</p>
                </div>
                <Progress value={c.value} size="sm" className="w-28" />
                <span className="w-10 text-right text-sm font-semibold">{c.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="none" className="xl:col-span-7">
          <div className="flex items-center justify-between p-6 pb-4">
            <h3 className="text-lg font-semibold">Pesanan Terbaru</h3>
            <Badge tone="neutral" variant="outline">
              Lihat semua
            </Badge>
          </div>
          <DataTable
            rows={orders}
            rowKey={(r) => r.id}
            className="rounded-none shadow-none"
            columns={[
              {
                key: "produk",
                header: "Produk",
                render: (r) => (
                  <span className="flex items-center gap-3">
                    <Avatar name={r.produk} shape="rounded" size="md" />
                    <span>
                      <b className="block">{r.produk}</b>
                      <span className="text-xs text-fg-3">{r.varian}</span>
                    </span>
                  </span>
                ),
              },
              { key: "kategori", header: "Kategori" },
              { key: "harga", header: "Harga" },
              {
                key: "status",
                header: "Status",
                render: (r) => <Badge tone={statusTone[r.status as keyof typeof statusTone]}>{r.status}</Badge>,
              },
            ]}
          />
        </Card>
      </div>
    </AppShell>
  )
}
