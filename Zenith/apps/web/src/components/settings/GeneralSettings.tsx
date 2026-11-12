"use client"

import { useState } from "react"
import { Moon, PanelLeft, Rows3, Save, Settings, Sun } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { usePreferences } from "@/components/providers/PreferencesProvider"
import { Button, FileUpload, FormCard, FormSection, Input, KeyboardForm, Select, Switch, Textarea, useToast } from "@/components/ui"
import { useHotkey } from "@/hooks/useHotkey"
import { APP_CONFIG, COMPANY } from "@/lib/app-config"

function Pilihan({ aktif, onClick, icon: Icon, label }: { aktif: boolean; onClick: () => void; icon: typeof Sun; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-1 flex-col items-center gap-2 rounded-xl border p-4 text-xs font-bold transition-colors ${
        aktif ? "border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300" : "border-slate-200 text-slate-500 hover:border-blue-300 dark:border-line"
      }`}
    >
      <Icon className="h-5 w-5" />
      {label}
    </button>
  )
}

export function GeneralSettings() {
  const toast = useToast()
  const { theme, setTheme, navLayout, setNavLayout } = usePreferences()
  const [nama, setNama] = useState<string>(APP_CONFIG.name)
  const simpan = () => toast.success("Pengaturan tersimpan (demo)")
  useHotkey({ key: "s", ctrl: true, allowInEditable: true }, simpan)

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <ListHeader
        icon={Settings}
        title="Pengaturan Umum"
        description="Identitas aplikasi, tampilan, dan preferensi. Ctrl+S untuk menyimpan."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Pengaturan" }, { label: "Umum" }]}
        action={<Button size="sm" pintasan="Ctrl+S" leftIcon={<Save className="h-3.5 w-3.5" />} onClick={simpan}>Simpan</Button>}
      />

      <FormCard>
        <FormSection title="Tampilan" description="Berlaku langsung dan diingat di perangkat ini.">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-bold text-slate-700 dark:text-fg-secondary">Tema</p>
              <div className="flex gap-3">
                <Pilihan aktif={theme === "light"} onClick={() => setTheme("light")} icon={Sun} label="Terang" />
                <Pilihan aktif={theme === "dark"} onClick={() => setTheme("dark")} icon={Moon} label="Gelap" />
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold text-slate-700 dark:text-fg-secondary">Letak Menu</p>
              <div className="flex gap-3">
                <Pilihan aktif={navLayout === "sidebar"} onClick={() => setNavLayout("sidebar")} icon={PanelLeft} label="Samping" />
                <Pilihan aktif={navLayout === "horizontal"} onClick={() => setNavLayout("horizontal")} icon={Rows3} label="Atas" />
              </div>
            </div>
          </div>
        </FormSection>
      </FormCard>

      <KeyboardForm onSubmit={simpan} className="space-y-5">
        <FormCard>
          <FormSection title="Identitas Aplikasi" description="Untuk nilai permanen, ubah lib/app-config.ts.">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input label="Nama aplikasi" value={nama} onChange={(e) => setNama(e.target.value)} />
              <Input label="Tagline" defaultValue={APP_CONFIG.tagline} />
              <Input label="Nama perusahaan" defaultValue={COMPANY.legalName} />
              <Input label="Email perusahaan" type="email" defaultValue={COMPANY.email} />
              <div className="md:col-span-2">
                <Textarea label="Alamat" rows={2} defaultValue={COMPANY.address} />
              </div>
              <div className="md:col-span-2">
                <FileUpload label="Logo" accept="image/*" helperText="PNG/SVG transparan, maks 1MB." />
              </div>
            </div>
          </FormSection>
        </FormCard>

        <FormCard>
          <FormSection title="Regional" description="Format angka, mata uang, dan zona waktu.">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Select label="Bahasa" value="id" options={[{ value: "id", label: "Bahasa Indonesia" }, { value: "en", label: "English" }]} />
              <Select label="Mata uang" value="idr" options={[{ value: "idr", label: "Rupiah (IDR)" }, { value: "usd", label: "Dolar AS (USD)" }]} />
              <Select label="Zona waktu" value="wib" options={[{ value: "wib", label: "WIB (UTC+7)" }, { value: "wita", label: "WITA (UTC+8)" }, { value: "wit", label: "WIT (UTC+9)" }]} />
            </div>
          </FormSection>
        </FormCard>

        <FormCard>
          <FormSection title="Notifikasi">
            <div className="space-y-3">
              <Switch label="Email saat ada pesanan baru" defaultChecked />
              <Switch label="Pengingat invoice jatuh tempo" defaultChecked />
              <Switch label="Ringkasan mingguan" />
            </div>
          </FormSection>
        </FormCard>
      </KeyboardForm>
    </div>
  )
}
