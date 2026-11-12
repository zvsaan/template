"use client"

import { useState } from "react"

import { Section } from "@/components/common/Panel"
import { Alert, Button, Input, KeyboardForm, Select, useToast } from "@/components/ui"
import { validateRequired, type FormErrors } from "@/lib/form-validation"

const KOSONG = { nama: "", email: "", peran: "", password: "" }

export function FormValidationDemo() {
  const toast = useToast()
  const [form, setForm] = useState(KOSONG)
  const [errors, setErrors] = useState<FormErrors>({})

  const simpan = () => {
    const e = validateRequired(form, [
      { key: "nama", label: "Nama" },
      { key: "email", label: "Email" },
      { key: "peran", label: "Peran" },
      { key: "password", label: "Password" },
    ])
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Format email tidak valid"
    if (form.password && form.password.length < 8) e.password = "Password minimal 8 karakter"
    setErrors(e)
    if (Object.keys(e).length === 0) {
      toast.success("Data valid & tersimpan (demo)")
      setForm(KOSONG)
    }
  }

  const ubah = (key: keyof typeof KOSONG) => (v: string) => {
    setForm({ ...form, [key]: v })
    if (errors[key]) setErrors({ ...errors, [key]: "" })
  }

  const jumlahGalat = Object.values(errors).filter(Boolean).length

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <Section className="xl:col-span-2" title="Form dengan Validasi" description="Coba tekan Simpan dengan isian kosong.">
        <KeyboardForm onSubmit={simpan} className="space-y-4">
          {jumlahGalat > 0 && <Alert variant="error" title="Periksa kembali">{jumlahGalat} isian perlu diperbaiki.</Alert>}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Nama" required value={form.nama} onChange={(e) => ubah("nama")(e.target.value)} error={errors.nama} />
            <Input label="Email" required type="email" value={form.email} onChange={(e) => ubah("email")(e.target.value)} error={errors.email} />
            <Select label="Peran" required placeholder="Pilih peran..." value={form.peran} onChange={ubah("peran")} error={errors.peran} options={["Admin", "Manager", "Sales"].map((p) => ({ value: p, label: p }))} />
            <Input label="Password" required isPassword value={form.password} onChange={(e) => ubah("password")(e.target.value)} error={errors.password} helperText="Minimal 8 karakter" />
          </div>
          <Button onClick={simpan}>Simpan</Button>
        </KeyboardForm>
      </Section>
      <Section title="Aturan Validasi">
        <ul className="list-disc space-y-2 pl-4 text-sm text-slate-600 dark:text-fg-secondary">
          <li>Tombol Simpan selalu aktif — tombol abu-abu tidak memberi tahu apa yang kurang.</li>
          <li>Kolom yang bermasalah ditandai merah beserta pesannya.</li>
          <li>Galat hilang begitu kolomnya diperbaiki.</li>
          <li>Logika ada di <code className="rounded bg-slate-100 px-1 text-xs dark:bg-white/10">lib/form-validation.ts</code>.</li>
        </ul>
      </Section>
    </div>
  )
}
