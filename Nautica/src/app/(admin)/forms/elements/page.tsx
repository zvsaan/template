"use client"

import { useState } from "react"
import { Globe, Mail, Search, User } from "lucide-react"

import { AppShell } from "@/components/layout"
import {
  Checkbox,
  Combobox,
  ComponentCard,
  CurrencyInput,
  DatePicker,
  DateRangePicker,
  FileUpload,
  Input,
  MultiSelect,
  NumberInput,
  PhoneInput,
  Radio,
  RadioGroup,
  Select,
  Slider,
  Switch,
  TagInput,
  Textarea,
  TimePicker,
  type DateRange,
} from "@/components/ui"
import { cityOptions, roleOptions } from "@/data/form-options"

export default function FormElementsPage() {
  const [name, setName] = useState("Dominica")
  const [date, setDate] = useState<Date>()
  const [range, setRange] = useState<DateRange>({})
  const [time, setTime] = useState("09:30")
  const [radio, setRadio] = useState("bulanan")
  const [vol, setVol] = useState(35)
  const [role, setRole] = useState<string | undefined>("editor")
  const [city, setCity] = useState<string[]>(["jakarta", "bandung"])
  const [tags, setTags] = useState(["react", "nextjs"])
  const [qty, setQty] = useState<number | null>(2)
  const [price, setPrice] = useState<number | null>(1500000)
  const [phone, setPhone] = useState("")
  const [extra, setExtra] = useState(cityOptions)

  return (
    <AppShell title="Elemen Form" crumbs={[{ label: "Form" }, { label: "Elemen Form" }]}>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="flex flex-col gap-6">
          <ComponentCard
            title="Input"
            description="Label + ikon info (hover), hint / error / success, required, corner, ikon, prefix/suffix, clearable, password toggle, addon."
          >
            <div className="flex flex-col gap-4">
              <Input
                label="Nama"
                info="Nama akan tampil di profil publik"
                value={name}
                onChange={(e) => setName(e.target.value)}
                clearable
                leftIcon={<User />}
                required
              />
              <Input
                label="Email"
                type="email"
                placeholder="nama@email.com"
                leftIcon={<Mail />}
                hint="Kami tidak akan spam."
                corner="Opsional"
              />
              <Input label="Password" type="password" placeholder="••••••••" info="Minimal 8 karakter" />
              <Input label="Username" defaultValue="dominica" prefix="@" success="Username tersedia" />
              <Input label="Website" leftAddon="https://" placeholder="nautica" rightAddon=".com" shape="rounded" />
              <Input label="Berat" suffix="kg" placeholder="0" type="number" shape="rounded" />
              <Input label="Dengan error" defaultValue="abc" error="Format tidak valid" />
              <Input label="Nonaktif" placeholder="Tidak bisa diisi" disabled />
              <div className="grid gap-3 sm:grid-cols-3">
                <Input size="sm" placeholder="Small" leftIcon={<Search />} />
                <Input size="md" placeholder="Medium" leftIcon={<Search />} />
                <Input size="lg" placeholder="Large" leftIcon={<Search />} />
              </div>
            </div>
          </ComponentCard>
          <ComponentCard
            title="Number · Currency · Phone"
            description="Stepper ±, clamp min/max, satuan; format ribuan Rp otomatis; kode negara bisa dicari."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberInput label="Jumlah" info="Maks 10" value={qty} onChange={setQty} min={0} max={10} suffix="pcs" />
              <CurrencyInput
                label="Harga"
                value={price}
                onChange={setPrice}
                hint={price ? `= Rp ${price.toLocaleString("id-ID")}` : undefined}
              />
              <PhoneInput
                label="Telepon"
                value={phone}
                onChange={setPhone}
                className="sm:col-span-2"
                hint={phone ? `Tersimpan: ${phone}` : "Angka saja, 0 di depan dibuang otomatis."}
              />
            </div>
          </ComponentCard>
          <ComponentCard
            title="Select · Combobox · MultiSelect · TagInput"
            description="Select native; Combobox bisa dicari + grup + deskripsi + clearable; MultiSelect chip + 'Tambah'; TagInput dengan saran."
          >
            <div className="flex flex-col gap-4">
              <Select
                label="Select native"
                placeholder="Pilih satu"
                options={[
                  { value: "a", label: "Opsi A" },
                  { value: "b", label: "Opsi B" },
                ]}
              />
              <Combobox
                label="Peran"
                info="Ketik untuk mencari"
                options={roleOptions}
                value={role}
                onChange={setRole}
                clearable
              />
              <MultiSelect
                label="Kota"
                options={extra}
                value={city}
                onChange={setCity}
                creatable
                onCreate={(l) => {
                  const v = l.toLowerCase()
                  setExtra((o) => [...o, { value: v, label: l }])
                  setCity((c) => [...c, v])
                }}
              />
              <TagInput
                label="Tag"
                value={tags}
                onChange={setTags}
                suggestions={["react", "nextjs", "tailwind", "prisma", "postgres", "typescript"]}
                max={6}
              />
              <Textarea label="Pesan" placeholder="Tulis pesan…" hint="Maks. 500 karakter." corner="0/500" />
            </div>
          </ComponentCard>
        </div>
        <div className="flex flex-col gap-6">
          <ComponentCard title="Checkbox, Radio, Switch">
            <div className="flex flex-col gap-4">
              <Checkbox label="Default" />
              <Checkbox label="Tercentang" defaultChecked />
              <Checkbox label="Dengan deskripsi" description="Teks bantuan di bawah label." defaultChecked />
              <Checkbox label="Nonaktif" disabled />
              <div className="flex gap-6">
                <Radio name="r" label="Radio A" defaultChecked />
                <Radio name="r" label="Radio B" />
                <Radio name="r" label="Nonaktif" disabled />
              </div>
              <Switch label="Switch default" />
              <Switch label="Switch aktif" defaultChecked />
              <Switch label="Ukuran kecil, hijau" size="sm" tone="success" defaultChecked />
              <Switch label="Nonaktif" disabled />
            </div>
          </ComponentCard>
          <ComponentCard title="Radio kartu">
            <RadioGroup
              name="paket"
              variant="cards"
              value={radio}
              onChange={setRadio}
              options={[
                { value: "bulanan", label: "Bulanan", description: "Rp 99rb / bulan" },
                { value: "tahunan", label: "Tahunan", description: "Rp 990rb / tahun" },
              ]}
            />
          </ComponentCard>
          <ComponentCard
            title="Tanggal & waktu"
            description="DatePicker (min/max, clearable, ganti bulan/tahun), DateRangePicker (preset + hover range), TimePicker (step menit, 'Sekarang')."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <DatePicker label="Tanggal" value={date} onChange={setDate} clearable minDate={new Date(2026, 0, 1)} />
              <TimePicker label="Jam" value={time} onChange={setTime} minuteStep={15} />
              <DateRangePicker label="Rentang" value={range} onChange={setRange} className="sm:col-span-2" />
            </div>
          </ComponentCard>
          <ComponentCard title="Slider">
            <Slider label="Volume" info="Geser untuk mengatur" value={vol} onChange={setVol} format={(v) => `${v}%`} />
          </ComponentCard>
          <ComponentCard
            title="File upload"
            description="Validasi tipe & ukuran, maks jumlah, preview gambar, progres per file, varian compact."
          >
            <div className="flex flex-col gap-4">
              <FileUpload label="Lampiran" accept="image/*,.pdf" maxSizeMb={5} maxFiles={3} />
              <FileUpload
                label="Foto profil"
                accept="image/*"
                multiple={false}
                variant="compact"
                icon={<Globe />}
                title="Unggah foto"
                description="PNG/JPG maks 2 MB"
                maxSizeMb={2}
              />
            </div>
          </ComponentCard>
        </div>
      </div>
    </AppShell>
  )
}
