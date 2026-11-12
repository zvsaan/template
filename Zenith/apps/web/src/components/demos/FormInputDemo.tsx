"use client"

import { useState } from "react"
import { Mail, Search, User } from "lucide-react"

import { Section } from "@/components/common/Panel"
import { Checkbox, CurrencyInput, Input, RadioGroup, Select, Switch, Textarea } from "@/components/ui"

export function FormInputDemo() {
  const [harga, setHarga] = useState(1500000)
  const [paket, setPaket] = useState("pro")

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Isian Teks">
        <div className="space-y-4">
          <Input label="Teks biasa" placeholder="Ketik sesuatu..." />
          <Input label="Dengan ikon" placeholder="Nama pengguna" leftIcon={<User className="h-4 w-4" />} />
          <Input label="Email" type="email" placeholder="nama@perusahaan.com" leftIcon={<Mail className="h-4 w-4" />} helperText="Kami tidak akan membagikan email kamu." />
          <Input label="Password" isPassword placeholder="••••••••" />
          <Input label="Cari" placeholder="Cari..." leftIcon={<Search className="h-4 w-4" />} sizeVariant="sm" />
          <Input label="Nonaktif" disabled value="Tidak bisa diubah" />
          <Input label="Dengan galat" error="Format tidak valid" defaultValue="abc" />
        </div>
      </Section>
      <div className="space-y-5">
        <Section title="Pilihan & Angka">
          <div className="space-y-4">
            <Select label="Select" placeholder="Pilih satu..." options={["Opsi A", "Opsi B", "Opsi C"].map((o) => ({ value: o, label: o }))} />
            <Select label="Select dengan pencarian" searchable placeholder="Cari kota..." options={["Jakarta", "Bandung", "Surabaya", "Medan", "Makassar"].map((o) => ({ value: o, label: o }))} />
            <CurrencyInput label="Nominal (Rupiah)" value={harga} onChange={setHarga} />
            <Textarea label="Textarea" rows={3} placeholder="Tulis catatan..." />
          </div>
        </Section>
        <Section title="Centang, Radio, Switch">
          <div className="space-y-4">
            <div className="space-y-2">
              <Checkbox label="Saya menyetujui syarat & ketentuan" defaultChecked />
              <Checkbox label="Kirimkan newsletter" />
              <Checkbox label="Nonaktif" disabled />
            </div>
            <RadioGroup name="paket" label="Paket" direction="row" value={paket} onChange={setPaket} options={[{ value: "basic", label: "Basic" }, { value: "pro", label: "Pro" }, { value: "enterprise", label: "Enterprise" }]} />
            <div className="space-y-2">
              <Switch label="Notifikasi email" defaultChecked />
              <Switch label="Mode hemat data" />
            </div>
          </div>
        </Section>
      </div>
    </div>
  )
}
