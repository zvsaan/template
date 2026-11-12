"use client";

import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import Drawer from "@/components/ui/drawer/Drawer";
import Checkbox from "@/components/ui/input/Checkbox";
import RadioGroup from "@/components/ui/input/RadioGroup";
import Select from "@/components/ui/select/Select";
import { useModal } from "@/hooks/useModal";

export default function DrawerExample() {
  const kanan = useModal();
  const bawah = useModal();

  return (
    <>
      <ComponentCard title="Panel Geser" desc="Dari kanan / bawah, dengan overlay & body yang bisa di-scroll">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" onClick={kanan.openModal}>Drawer Kanan</Button>
          <Button variant="outline" size="sm" onClick={bawah.openModal}>Drawer Bawah</Button>
        </div>
      </ComponentCard>

      <Drawer
        isOpen={kanan.isOpen}
        onClose={kanan.closeModal}
        side="right"
        title="Filter Data"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={kanan.closeModal}>Reset</Button>
            <Button size="sm" onClick={kanan.closeModal}>Terapkan</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Select
            label="Kategori"
            options={[{ value: "a", label: "Elektronik" }, { value: "b", label: "Pakaian" }, { value: "c", label: "Aksesoris" }]}
            searchable
            placeholder="Semua kategori"
          />
          <RadioGroup
            defaultValue="all"
            options={[{ value: "all", label: "Semua status" }, { value: "active", label: "Aktif" }, { value: "inactive", label: "Nonaktif" }]}
          />
          <Checkbox label="Hanya yang stoknya tersedia" />
        </div>
      </Drawer>

      <Drawer isOpen={bawah.isOpen} onClose={bawah.closeModal} side="bottom" title="Aksi Cepat">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {["Tambah Data", "Import", "Buat Laporan", "Kirim Email"].map((a) => (
            <button
              key={a}
              onClick={bawah.closeModal}
              className="rounded-xl border border-(--border-default) bg-(--surface-muted) p-4 text-sm font-medium text-(--text-body) hover:bg-(--color-primary-light) hover:text-(--color-primary)"
            >
              {a}
            </button>
          ))}
        </div>
      </Drawer>
    </>
  );
}
