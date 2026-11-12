import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import Card from "@/components/ui/card/Card";
import ProductCard from "@/components/ui/card/ProductCard";

export const metadata: Metadata = { title: "Cards" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Cards" />
      <div className="space-y-6">
        <ComponentCard title="Stat Cards">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card>
              <p className="mb-2 text-xs font-semibold uppercase text-(--text-caption)">Pelanggan</p>
              <p className="text-2xl font-bold text-(--text-heading)">1.247</p>
              <p className="mt-1 text-xs text-(--color-emerald)">+12%</p>
            </Card>
            <Card>
              <p className="mb-2 text-xs font-semibold uppercase text-(--text-caption)">Pendapatan</p>
              <p className="text-2xl font-bold text-(--text-heading)">Rp 45,2 jt</p>
              <p className="mt-1 text-xs text-(--color-emerald)">+8%</p>
            </Card>
            <Card>
              <p className="mb-2 text-xs font-semibold uppercase text-(--text-caption)">Pesanan</p>
              <p className="text-2xl font-bold text-(--text-heading)">47</p>
              <p className="mt-1 text-xs text-(--color-primary)">hari ini</p>
            </Card>
          </div>
        </ComponentCard>
        <ComponentCard title="Header & Footer">
          <Card
            title="Agenda Hari Ini"
            desc="3 agenda terjadwal"
            action={<Button variant="chip" size="sm">Lihat Semua</Button>}
            footer={<p className="text-xs text-(--text-caption)">Diperbarui 5 menit lalu</p>}
          >
            <div className="space-y-2 text-sm text-(--text-body)">
              <p>• Rapat tim — 09:00</p>
              <p>• Review desain — 13:00</p>
              <p>• Demo klien — 16:00</p>
            </div>
          </Card>
        </ComponentCard>
        <ComponentCard title="Variants" desc="premium, gradient-border, accent-top, glass">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card variant="premium" hover>
              <p className="text-sm font-semibold text-(--text-heading)">Premium</p>
              <p className="mt-1 text-xs text-(--text-caption)">Surface gradient halus + hover lift.</p>
            </Card>
            <Card variant="gradient-border" hover>
              <p className="text-sm font-semibold text-(--text-heading)">Gradient Border</p>
              <p className="mt-1 text-xs text-(--text-caption)">Border gradient primary ke accent.</p>
            </Card>
            <Card variant="accent-top" hover>
              <p className="text-sm font-semibold text-(--text-heading)">Accent Top</p>
              <p className="mt-1 text-xs text-(--text-caption)">Bar aksen gradient di atas.</p>
            </Card>
            <Card variant="glass" hover>
              <p className="text-sm font-semibold text-(--text-heading)">Glass</p>
              <p className="mt-1 text-xs text-(--text-caption)">Efek kaca blur transparan.</p>
            </Card>
          </div>
        </ComponentCard>
        <ComponentCard title="KPI dengan Gradient Text">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <Card variant="premium">
              <p className="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">Pengguna Aktif</p>
              <p className="mt-1 text-3xl font-bold text-gradient-primary">1.247</p>
            </Card>
            <Card variant="premium">
              <p className="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">Pendapatan</p>
              <p className="mt-1 text-3xl font-bold text-gradient-emerald">Rp45jt</p>
            </Card>
            <Card variant="premium">
              <p className="text-xs font-semibold uppercase tracking-wider text-(--text-muted)">Sedang Online</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="pulse-live h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <p className="text-3xl font-bold text-(--text-heading)">23</p>
              </div>
            </Card>
          </div>
        </ComponentCard>
        <ComponentCard title="Product Cards">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <ProductCard title="Sepatu Lari Pro" category="Sepatu" price="Rp 1.250.000" oldPrice="Rp 1.500.000" badge={{ label: "Promo", color: "error" }} stock={8} action={<Button size="sm" round="lg" className="w-full">+ Keranjang</Button>} />
            <ProductCard title="Kaos Basic" category="Pakaian" price="Rp 120.000" badge={{ label: "Baru", color: "emerald" }} stock={50} action={<Button variant="outline" size="sm" round="lg" className="w-full">Detail</Button>} />
            <ProductCard title="Botol Minum 1L" category="Aksesoris" price="Rp 95.000" stock={0} />
            <ProductCard title="Tas Ransel" category="Tas" price="Rp 350.000" stock={120} action={<Button size="sm" round="lg" className="w-full">+ Keranjang</Button>} />
          </div>
        </ComponentCard>
      </div>
    </div>
  );
}
