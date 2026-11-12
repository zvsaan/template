"use client";

import { useState } from "react";
import { CreditCard, Package, Users } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import Tabs from "@/components/ui/tabs/Tabs";

export default function TabsExample() {
  const [tab, setTab] = useState("profil");
  const [filter, setFilter] = useState("semua");
  const [periode, setPeriode] = useState("bulanan");

  return (
    <div className="space-y-6">
      <ComponentCard title="Underline (default)">
        <Tabs
          items={[
            { value: "profil", label: "Profil" },
            { value: "keamanan", label: "Keamanan" },
            { value: "notifikasi", label: "Notifikasi" },
            { value: "tagihan", label: "Tagihan" },
          ]}
          value={tab}
          onChange={setTab}
        />
        <p className="text-sm text-(--text-body)">Tab aktif: <span className="font-semibold text-(--color-primary)">{tab}</span></p>
      </ComponentCard>
      <ComponentCard title="Dengan Badge & Disabled">
        <Tabs
          items={[
            { value: "semua", label: "Semua", badge: 124 },
            { value: "aktif", label: "Aktif", badge: 98 },
            { value: "pending", label: "Pending", badge: 21 },
            { value: "arsip", label: "Arsip", badge: 5, disabled: true },
          ]}
          value={filter}
          onChange={setFilter}
        />
      </ComponentCard>
      <ComponentCard title="Pill">
        <Tabs
          variant="pill"
          items={[
            { value: "harian", label: "Harian" },
            { value: "mingguan", label: "Mingguan" },
            { value: "bulanan", label: "Bulanan" },
            { value: "tahunan", label: "Tahunan" },
          ]}
          value={periode}
          onChange={setPeriode}
        />
      </ComponentCard>
      <ComponentCard title="Segment" desc="Indikator meluncur dengan background primary">
        <Tabs
          variant="segment"
          items={[
            { value: "harian", label: "Harian" },
            { value: "mingguan", label: "Mingguan" },
            { value: "bulanan", label: "Bulanan" },
          ]}
          value={periode}
          onChange={setPeriode}
        />
      </ComponentCard>
      <ComponentCard title="Dengan Ikon">
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { value: "profil", label: "Pengguna", icon: <Users className="h-4 w-4" />, badge: 12 },
            { value: "keamanan", label: "Produk", icon: <Package className="h-4 w-4" /> },
            { value: "tagihan", label: "Pembayaran", icon: <CreditCard className="h-4 w-4" />, badge: 3 },
          ]}
        />
      </ComponentCard>
      <ComponentCard title="Ukuran Kecil & Full Width">
        <div className="space-y-4">
          <Tabs size="sm" items={[{ value: "profil", label: "Tab 1" }, { value: "keamanan", label: "Tab 2" }, { value: "notifikasi", label: "Tab 3" }]} value={tab} onChange={setTab} />
          <Tabs fullWidth items={[{ value: "profil", label: "Full" }, { value: "keamanan", label: "Width" }, { value: "notifikasi", label: "Tabs" }]} value={tab} onChange={setTab} />
        </div>
      </ComponentCard>
    </div>
  );
}
