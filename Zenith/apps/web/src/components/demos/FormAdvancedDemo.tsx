"use client"

import { useState } from "react"

import { Section } from "@/components/common/Panel"
import { Autocomplete, ColorPicker, DatePicker, DateRangePicker, FileUpload, InputMask, MultiSelect, PercentageInput, TagInput, TimePicker } from "@/components/ui"

const KOTA = ["Jakarta", "Bandung", "Surabaya", "Semarang", "Yogyakarta", "Medan", "Makassar", "Denpasar"]

export function FormAdvancedDemo() {
  const [tanggal, setTanggal] = useState("2026-10-27")
  const [dari, setDari] = useState("2026-10-01")
  const [sampai, setSampai] = useState("2026-10-31")
  const [tag, setTag] = useState(["urgent", "klien-baru"])
  const [modul, setModul] = useState(["pesanan", "proyek"])
  const [warna, setWarna] = useState("#2563eb")
  const [kartu, setKartu] = useState("")
  const [diskon, setDiskon] = useState(10)
  const [kota, setKota] = useState("")

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Tanggal & Waktu" description="Bisa diketik langsung (dd/mm/yyyy) atau dipilih.">
        <div className="space-y-4">
          <DatePicker label="Tanggal" value={tanggal} onValueChange={setTanggal} />
          <DateRangePicker label="Rentang tanggal" startValue={dari} endValue={sampai} onStartChange={setDari} onEndChange={setSampai} />
          <TimePicker label="Jam" defaultValue="09:00" />
        </div>
      </Section>
      <Section title="Tag & Multi-pilihan">
        <div className="space-y-4">
          <TagInput label="Tag" value={tag} onChange={setTag} placeholder="Ketik lalu Enter..." />
          <MultiSelect label="Akses modul" value={modul} onChange={setModul} options={[{ value: "pesanan", label: "Pesanan" }, { value: "proyek", label: "Proyek" }, { value: "klien", label: "Klien" }, { value: "laporan", label: "Laporan" }]} />
          <Autocomplete label="Kota (autocomplete)" value={kota} onChange={setKota} suggestions={KOTA} placeholder="Ketik nama kota..." />
        </div>
      </Section>
      <Section title="Format Khusus">
        <div className="space-y-4">
          <InputMask label="Nomor kartu" mask="9999-9999-9999-9999" value={kartu} onChange={setKartu} placeholder="0000-0000-0000-0000" />
          <PercentageInput label="Diskon" value={diskon} onChangeValue={setDiskon} />
          <ColorPicker label="Warna brand" value={warna} onChange={setWarna} />
        </div>
      </Section>
      <Section title="Unggah Berkas">
        <FileUpload label="Lampiran" multiple helperText="PDF, JPG, atau PNG — maks 5MB per berkas." />
      </Section>
    </div>
  )
}
