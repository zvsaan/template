"use client"

import { Button, FormCard, FormSection, Input, KeyboardForm, Select, Textarea, useToast } from "@/components/ui"
import { Section } from "@/components/common/Panel"

export function FormLayoutDemo() {
  const toast = useToast()
  const kirim = () => toast.success("Form terkirim (demo)")

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Section title="Satu Kolom" description="Cocok untuk form pendek seperti login atau kontak.">
          <KeyboardForm onSubmit={kirim} className="space-y-4">
            <Input label="Nama" placeholder="Nama lengkap" />
            <Input label="Email" type="email" placeholder="nama@perusahaan.com" />
            <Textarea label="Pesan" rows={3} placeholder="Tulis pesan..." />
            <Button onClick={kirim}>Kirim</Button>
          </KeyboardForm>
        </Section>
        <Section title="Dua Kolom" description="Menghemat ruang untuk isian yang banyak.">
          <KeyboardForm onSubmit={kirim} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Nama depan" />
            <Input label="Nama belakang" />
            <Input label="Telepon" />
            <Select label="Kota" placeholder="Pilih kota..." options={["Jakarta", "Bandung", "Surabaya"].map((k) => ({ value: k, label: k }))} />
            <div className="sm:col-span-2">
              <Input label="Alamat" />
            </div>
            <div className="sm:col-span-2 flex justify-end gap-2">
              <Button variant="outline">Batal</Button>
              <Button onClick={kirim}>Simpan</Button>
            </div>
          </KeyboardForm>
        </Section>
      </div>

      <FormCard>
        <FormSection title="Form Berseksi" description="Judul & keterangan di kiri, isian di kanan — pola form pengaturan.">
          <KeyboardForm onSubmit={kirim} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Nama perusahaan" />
            <Input label="NPWP" />
            <Input label="Email penagihan" type="email" />
            <Input label="Website" placeholder="https://" />
          </KeyboardForm>
        </FormSection>
      </FormCard>
    </div>
  )
}
