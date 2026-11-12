"use client"

import { useState } from "react"
import { Building2, Mail, Pencil, Plus, Trash2, UserCheck, Users, Wallet } from "lucide-react"
import { CLIENT_SEGMENTS } from "@zenith/shared"

import { ListHeader } from "@/components/common/ListHeader"
import { Panel } from "@/components/common/Panel"
import { StatCard, StatGrid } from "@/components/common/StatCard"
import { Avatar, Badge, Button, FilterableTable, Input, KeyboardForm, Modal, RowActions, Select, useToast, type FilterableColumn } from "@/components/ui"
import { pintasanDaftar, usePintasanTambah } from "@/components/ui/Daftar"
import { rupiah, rupiahRingkas, tanggal } from "@/lib/format"
import type { ClientRow } from "@/services/clients"

const FORM_KOSONG = { nama: "", perusahaan: "", email: "", telepon: "", kota: "", segmen: "Korporat" }

export function ClientList({ clients }: { clients: ClientRow[] }) {
  const toast = useToast()
  const [buka, setBuka] = useState(false)
  const [form, setForm] = useState(FORM_KOSONG)
  usePintasanTambah(() => setBuka(true), !buka)

  const simpan = () => {
    if (!form.nama || !form.perusahaan) return toast.error("Nama dan perusahaan wajib diisi.")
    toast.success(`${form.perusahaan} ditambahkan (demo)`)
    setForm(FORM_KOSONG)
    setBuka(false)
  }

  const columns: FilterableColumn<ClientRow>[] = [
    {
      key: "klien",
      header: "Klien",
      cell: (c) => (
        <div className="flex items-center gap-3">
          <Avatar name={c.nama} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900 dark:text-fg">{c.perusahaan}</p>
            <p className="truncate text-[11px] text-slate-400">{c.kode} · {c.nama}</p>
          </div>
        </div>
      ),
      filterValue: (c) => `${c.kode} ${c.perusahaan} ${c.nama} ${c.email}`,
      sortValue: (c) => c.perusahaan,
    },
    { key: "kontak", header: "Kontak", cell: (c) => <div className="text-xs"><p>{c.email}</p><p className="text-slate-400">{c.telepon}</p></div> },
    { key: "kota", header: "Kota", cell: (c) => c.kota, filterValue: (c) => c.kota, sortValue: (c) => c.kota },
    { key: "segmen", header: "Segmen", cell: (c) => <Badge variant="outline" size="sm">{c.segmen}</Badge>, filterValue: (c) => c.segmen, sortValue: (c) => c.segmen },
    { key: "proyek", header: "Proyek", cell: (c) => c.jumlahProyek, sortValue: (c) => c.jumlahProyek, headClassName: "text-center", cellClassName: "text-center" },
    { key: "nilai", header: "Nilai Pesanan", cell: (c) => <span className="font-semibold tabular-nums">{rupiah(c.nilaiPesanan)}</span>, sortValue: (c) => c.nilaiPesanan, headClassName: "text-right", cellClassName: "text-right" },
    { key: "status", header: "Status", cell: (c) => <Badge variant={c.aktif ? "success" : "secondary"} size="sm" dot>{c.aktif ? "Aktif" : "Nonaktif"}</Badge>, sortValue: (c) => Number(c.aktif) },
    { key: "bergabung", header: "Bergabung", cell: (c) => tanggal(c.bergabung), sortValue: (c) => c.bergabung },
    {
      key: "aksi",
      header: "Aksi",
      sortable: false,
      cell: (c) => (
        <RowActions
          items={[
            { label: "Kirim email", icon: Mail, onClick: () => toast.info(`Menulis email ke ${c.email}`) },
            { label: "Ubah", icon: Pencil, onClick: () => toast.info(`Ubah ${c.perusahaan} (demo)`) },
            { label: "Hapus", icon: Trash2, danger: true, onClick: () => toast.success(`${c.perusahaan} dihapus (demo)`) },
          ]}
        />
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <ListHeader
        icon={Users}
        title="Klien"
        description="Data klien beserta nilai pesanan dan proyeknya."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Aplikasi" }, { label: "Klien" }]}
        action={
          <Button size="sm" pintasan="Ctrl+N" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => setBuka(true)}>
            Tambah
          </Button>
        }
      />

      <StatGrid>
        <StatCard icon={Users} label="Total Klien" value={clients.length} caption="terdaftar" />
        <StatCard icon={UserCheck} tone="emerald" label="Klien Aktif" value={clients.filter((c) => c.aktif).length} caption="sedang bekerja sama" />
        <StatCard icon={Building2} tone="violet" label="Korporat" value={clients.filter((c) => c.segmen === "Korporat").length} caption="segmen terbesar" />
        <StatCard icon={Wallet} tone="amber" label="Total Nilai Pesanan" value={rupiahRingkas(clients.reduce((t, c) => t + c.nilaiPesanan, 0))} caption="seluruh klien" />
      </StatGrid>

      <Panel>
        <FilterableTable
          columns={columns}
          rows={clients}
          rowKey={(c) => c.id}
          searchPlaceholder="Cari nama, perusahaan, email, kota..."
          pintasan={pintasanDaftar({ tambah: "Tambah klien" }).filter((p) => p.tombol[0] !== "/")}
        />
      </Panel>

      <Modal
        isOpen={buka}
        onClose={() => setBuka(false)}
        title="Tambah Klien"
        subtitle="Enter untuk pindah isian, Enter di isian terakhir untuk menyimpan."
        footer={
          <>
            <Button variant="outline" onClick={() => setBuka(false)}>Batal</Button>
            <Button onClick={simpan}>Simpan</Button>
          </>
        }
      >
        <KeyboardForm onSubmit={simpan} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Nama kontak" required value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} />
          <Input label="Perusahaan" required value={form.perusahaan} onChange={(e) => setForm({ ...form, perusahaan: e.target.value })} />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Telepon" value={form.telepon} onChange={(e) => setForm({ ...form, telepon: e.target.value })} />
          <Input label="Kota" value={form.kota} onChange={(e) => setForm({ ...form, kota: e.target.value })} />
          <Select label="Segmen" options={CLIENT_SEGMENTS.map((s) => ({ value: s, label: s }))} value={form.segmen} onChange={(segmen) => setForm({ ...form, segmen })} />
        </KeyboardForm>
      </Modal>
    </div>
  )
}
