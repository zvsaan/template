"use client"

import { Laptop, LogOut, ShieldCheck, Smartphone } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { Badge, Button, FormCard, FormSection, Input, KeyboardForm, Switch, useToast } from "@/components/ui"

const SESI = [
  { id: "s1", perangkat: "Chrome · Windows", lokasi: "Jakarta, Indonesia", waktu: "Sesi ini", icon: Laptop, ini: true },
  { id: "s2", perangkat: "Safari · iPhone 15", lokasi: "Jakarta, Indonesia", waktu: "2 jam lalu", icon: Smartphone },
  { id: "s3", perangkat: "Edge · Windows", lokasi: "Bandung, Indonesia", waktu: "3 hari lalu", icon: Laptop },
]

export function SecuritySettings() {
  const toast = useToast()
  const gantiPassword = () => toast.success("Password diperbarui (demo)")

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <ListHeader
        icon={ShieldCheck}
        title="Keamanan"
        description="Password, verifikasi dua langkah, dan sesi aktif."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Pengaturan" }, { label: "Keamanan" }]}
      />

      <FormCard>
        <FormSection title="Ganti Password" description="Minimal 8 karakter, kombinasi huruf dan angka.">
          <KeyboardForm onSubmit={gantiPassword} className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Input label="Password lama" isPassword />
            <Input label="Password baru" isPassword />
            <Input label="Ulangi password baru" isPassword />
          </KeyboardForm>
          <div className="mt-4 flex justify-end">
            <Button onClick={gantiPassword}>Perbarui Password</Button>
          </div>
        </FormSection>
      </FormCard>

      <FormCard>
        <FormSection title="Verifikasi Dua Langkah">
          <div className="space-y-3">
            <Switch label="Aktifkan verifikasi dua langkah (OTP)" defaultChecked />
            <Switch label="Minta OTP saat masuk dari perangkat baru" defaultChecked />
          </div>
        </FormSection>
      </FormCard>

      <FormCard>
        <FormSection
          title="Sesi Aktif"
          actions={<Button variant="outline" size="sm" leftIcon={<LogOut className="h-3.5 w-3.5" />} onClick={() => toast.success("Semua sesi lain diakhiri (demo)")}>Keluar dari semua</Button>}
        >
          <ul className="divide-y divide-slate-100 dark:divide-line">
            {SESI.map(({ id, perangkat, lokasi, waktu, icon: Icon, ini }) => (
              <li key={id} className="flex items-center gap-3 py-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-white/5">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800 dark:text-fg">{perangkat}</p>
                  <p className="text-xs text-slate-500">{lokasi} · {waktu}</p>
                </div>
                {ini ? <Badge variant="success" size="sm">Perangkat ini</Badge> : <Button variant="ghost" size="sm" onClick={() => toast.success(`Sesi ${perangkat} diakhiri`)}>Akhiri</Button>}
              </li>
            ))}
          </ul>
        </FormSection>
      </FormCard>
    </div>
  )
}
