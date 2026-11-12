"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import DatePicker from "@/components/ui/datepicker/DatePicker";
import SegmentedDateInput from "@/components/ui/datepicker/SegmentedDateInput";
import TimePicker from "@/components/ui/datepicker/TimePicker";
import Dropzone from "@/components/ui/dropzone/Dropzone";
import Checkbox from "@/components/ui/input/Checkbox";
import CurrencyInput from "@/components/ui/input/CurrencyInput";
import PhoneInput, { type Country } from "@/components/ui/input/PhoneInput";
import RadioGroup from "@/components/ui/input/RadioGroup";
import TextInput from "@/components/ui/input/TextInput";
import Textarea from "@/components/ui/input/Textarea";
import Select from "@/components/ui/select/Select";
import Switch from "@/components/ui/switch/Switch";
import { useToast } from "@/components/ui/toast/ToastContext";
import countriesData from "@/data/countries.json";

const countries = countriesData as Country[];

const opsiPeran = [
  { value: "admin", label: "Admin", desc: "Akses penuh" },
  { value: "editor", label: "Editor", desc: "Bisa mengubah konten" },
  { value: "viewer", label: "Viewer", desc: "Hanya melihat" },
];

export default function FormElementsExample() {
  const toast = useToast();
  const [peran, setPeran] = useState<string | string[]>("");
  const [akses, setAkses] = useState<string | string[]>([]);
  const [tag, setTag] = useState<string | string[]>([]);

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <div className="space-y-6">
        <ComponentCard title="Input Teks" desc="text, email (validasi), password, number, search">
          <TextInput label="Nama" placeholder="Nama lengkap" />
          <TextInput label="Email" type="email" placeholder="email@contoh.id" validate required errorText="Format email tidak valid" successText="Email valid" />
          <TextInput label="Password" type="password" placeholder="••••••••" />
          <TextInput label="Angka" type="number" placeholder="0" />
          <TextInput label="Cari" type="search" placeholder="Cari..." startIcon={<Search className="h-4 w-4" />} />
          <TextInput label="Dengan tooltip label" labelInfo="Kode unik untuk identifikasi data." placeholder="KODE-001" hint="Minimal 4 karakter" />
        </ComponentCard>

        <ComponentCard title="State Input">
          <TextInput label="Sukses" defaultValue="Raka Pradana" success successText="Data valid" />
          <TextInput label="Error" defaultValue="xx" error errorText="Tidak valid" />
          <TextInput label="Disabled" defaultValue="Tidak bisa diedit" disabled />
        </ComponentCard>

        <ComponentCard title="Input Khusus">
          <CurrencyInput label="Nominal (Rupiah)" labelInfo="Format angka otomatis menjadi 1.000.000." defaultValue={1000000} />
          <PhoneInput label="Nomor HP" countries={countries} defaultCountry="id" hint="Angka 0 di depan otomatis dihapus" />
          <Textarea label="Catatan" placeholder="Tulis catatan..." rows={4} maxLength={200} showCount />
        </ComponentCard>

        <ComponentCard title="Upload File" desc="Validasi tipe, ukuran, dan jumlah file">
          <Dropzone
            title="Tarik gambar ke sini"
            description="atau klik untuk memilih (PNG/JPG, maks 2MB)"
            validation={{ accept: ["image/png", "image/jpeg"], maxSizeMB: 2, maxFiles: 4 }}
            onReject={(file, reason) => toast.error(`${file.name}: ${reason}`)}
          />
        </ComponentCard>
      </div>

      <div className="space-y-6">
        <ComponentCard title="Select" desc="single, multiple, dan addable">
          <Select label="Peran" options={opsiPeran} value={peran} onChange={setPeran} searchable placeholder="Pilih peran..." />
          <Select
            label="Akses Modul"
            options={[{ value: "dashboard", label: "Dashboard" }, { value: "laporan", label: "Laporan" }, { value: "pengguna", label: "Pengguna" }, { value: "pengaturan", label: "Pengaturan" }]}
            value={akses}
            onChange={setAkses}
            multiple
            searchable
            placeholder="Pilih modul..."
          />
          <Select
            label="Tag"
            options={[{ value: "vip", label: "VIP" }, { value: "baru", label: "Baru" }, { value: "loyal", label: "Loyal" }]}
            value={tag}
            onChange={setTag}
            multiple
            searchable
            addable
            placeholder="Pilih atau ketik tag baru..."
          />
        </ComponentCard>

        <ComponentCard title="Tanggal & Waktu">
          <DatePicker mode="single" label="Tanggal" placeholder="Pilih tanggal" />
          <DatePicker mode="range" label="Rentang Tanggal" placeholder="Pilih rentang" />
          <DatePicker mode="month" label="Bulan" placeholder="Pilih bulan" />
          <SegmentedDateInput label="Tanggal Lahir (dd/mm/yyyy)" />
          <TimePicker label="Jam (24 jam)" placeholder="Pilih waktu" />
          <TimePicker label="Jam (12 jam)" use12Hours minuteStep={5} placeholder="Pilih waktu" />
        </ComponentCard>

        <ComponentCard title="Checkbox & Radio">
          <div className="space-y-3">
            <Checkbox label="Kirim notifikasi email" defaultChecked />
            <Checkbox label="Kirim pengingat WhatsApp" description="Pesan otomatis sebelum jatuh tempo" />
            <Checkbox label="Disabled" disabled />
          </div>
          <RadioGroup
            defaultValue="bulanan"
            options={[
              { value: "bulanan", label: "Bulanan", description: "Ditagih setiap bulan" },
              { value: "tahunan", label: "Tahunan", description: "Hemat 20%" },
            ]}
          />
          <RadioGroup direction="horizontal" defaultValue="l" options={[{ value: "l", label: "Laki-laki" }, { value: "p", label: "Perempuan" }]} />
        </ComponentCard>

        <ComponentCard title="Switch" desc="default, icon, theme, labeled">
          <div className="flex flex-wrap items-center gap-6">
            <Switch variant="default" label="Default" defaultChecked />
            <Switch variant="icon" label="Ikon" defaultChecked />
            <Switch variant="theme" label="Tema" defaultChecked />
            <Switch variant="labeled" label="Label" defaultChecked />
            <Switch color="emerald" label="Emerald" defaultChecked />
            <Switch size="sm" label="Kecil" defaultChecked />
            <Switch label="Disabled" disabled />
          </div>
        </ComponentCard>
      </div>
    </div>
  );
}
