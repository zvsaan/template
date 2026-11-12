"use client";

import { useState } from "react";
import ComponentCard from "@/components/common/ComponentCard";
import Breadcrumb from "@/components/ui/breadcrumb/Breadcrumb";
import Pagination from "@/components/ui/pagination/Pagination";

export default function PaginationExample() {
  const [page, setPage] = useState(1);

  return (
    <div className="space-y-6">
      <ComponentCard title="Pagination" desc="Dengan ellipsis otomatis">
        <Pagination currentPage={page} totalPages={12} onPageChange={setPage} />
        <p className="text-xs text-(--text-caption)">Halaman aktif: {page}</p>
      </ComponentCard>
      <ComponentCard title="Breadcrumb" desc="Variasi pemisah: chevron, slash, dot">
        <div className="space-y-4">
          <Breadcrumb items={[{ label: "Pengguna", href: "/basic-tables" }, { label: "Daftar", href: "/data-tables" }, { label: "Raka Pradana" }]} />
          <Breadcrumb separator="slash" items={[{ label: "Produk", href: "/" }, { label: "Elektronik" }]} />
          <Breadcrumb separator="dot" showHome={false} items={[{ label: "Dashboard", href: "/" }, { label: "Laporan", href: "/" }, { label: "Pendapatan" }]} />
        </div>
      </ComponentCard>
    </div>
  );
}
