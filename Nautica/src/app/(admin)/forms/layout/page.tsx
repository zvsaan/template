"use client"

import { useState } from "react"

import { AppShell } from "@/components/layout"
import { Button, Checkbox, ComponentCard, Divider, Input, Select, Stepper, Switch, Textarea } from "@/components/ui"

export default function FormLayoutPage() {
  const [step, setStep] = useState(1)
  return (
    <AppShell title="Layout Form" crumbs={[{ label: "Form" }, { label: "Layout Form" }]}>
      <div className="grid gap-6 xl:grid-cols-2">
        <ComponentCard title="Form kontak" description="Layout vertikal sederhana.">
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Nama depan" placeholder="Nama depan" required />
              <Input label="Nama belakang" placeholder="Nama belakang" />
            </div>
            <Input label="Email" type="email" placeholder="nama@email.com" required />
            <Select
              label="Subjek"
              placeholder="Pilih subjek"
              options={[
                { value: "a", label: "Pertanyaan umum" },
                { value: "b", label: "Dukungan teknis" },
              ]}
            />
            <Textarea label="Pesan" placeholder="Tulis pesan…" />
            <Checkbox label="Saya setuju dengan syarat & ketentuan" />
            <div className="flex justify-end gap-3">
              <Button variant="ghost">Reset</Button>
              <Button type="submit">Kirim</Button>
            </div>
          </form>
        </ComponentCard>
        <div className="flex flex-col gap-6">
          <ComponentCard title="Form horizontal" description="Label di kiri, kontrol di kanan.">
            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              {[
                ["Nama", <Input key="n" placeholder="Nama lengkap" />],
                ["Email", <Input key="e" type="email" placeholder="nama@email.com" />],
                [
                  "Peran",
                  <Select
                    key="r"
                    options={[
                      { value: "a", label: "Admin" },
                      { value: "u", label: "User" },
                    ]}
                  />,
                ],
                ["Aktif", <Switch key="s" defaultChecked />],
              ].map(([l, c]) => (
                <div key={l as string} className="grid items-center gap-2 sm:grid-cols-[140px_1fr]">
                  <label className="text-sm font-semibold">{l as string}</label>
                  {c}
                </div>
              ))}
              <Divider />
              <div className="flex justify-end">
                <Button>Simpan</Button>
              </div>
            </form>
          </ComponentCard>
          <ComponentCard title="Form bertahap (wizard)">
            <Stepper
              steps={[{ label: "Akun" }, { label: "Profil" }, { label: "Konfirmasi" }]}
              current={step}
              className="mb-6"
            />
            {step === 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Username" />
                <Input label="Password" type="password" />
              </div>
            )}
            {step === 1 && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Nama lengkap" />
                <Input label="Telepon" />
                <Textarea label="Bio" className="sm:col-span-2" />
              </div>
            )}
            {step === 2 && <p className="text-sm text-fg-2">Periksa kembali data kamu lalu tekan Selesai.</p>}
            <div className="mt-6 flex justify-between">
              <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
                Kembali
              </Button>
              <Button onClick={() => setStep((s) => Math.min(2, s + 1))}>{step === 2 ? "Selesai" : "Lanjut"}</Button>
            </div>
          </ComponentCard>
        </div>
      </div>
    </AppShell>
  )
}
