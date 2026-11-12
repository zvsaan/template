"use client"

import { useState } from "react"
import { Bell, CreditCard, Lock, Palette, User } from "lucide-react"
import { z } from "zod"

import { useForm } from "@/lib/use-form"
import { AppShell } from "@/components/layout"
import { useTheme } from "@/components/providers/ThemeProvider"
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardHeader,
  ColorPicker,
  ConfirmDialog,
  Divider,
  FileUpload,
  Input,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  useToast,
} from "@/components/ui"

const profileSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().min(8, "Nomor terlalu pendek").optional().or(z.literal("")),
  bio: z.string().max(160, "Maks 160 karakter").optional(),
})
const passwordSchema = z
  .object({
    current: z.string().min(1, "Wajib diisi"),
    next: z.string().min(8, "Minimal 8 karakter").regex(/[0-9]/, "Harus ada angka"),
    confirm: z.string(),
  })
  .refine((v) => v.next === v.confirm, { message: "Konfirmasi tidak sama", path: ["confirm"] })

export default function SettingsPage() {
  const t = useToast()
  const { theme, setTheme } = useTheme()
  const [brand, setBrand] = useState("#3b6cff")
  const [del, setDel] = useState(false)
  const profile = useForm({
    schema: profileSchema,
    initial: { name: "Dominica Selina", email: "dominica@nautica.id", phone: "", bio: "Super Admin" },
    onSubmit: async () => {
      await new Promise((r) => setTimeout(r, 600))
      t.success("Profil tersimpan")
    },
  })
  const pw = useForm({
    schema: passwordSchema,
    initial: { current: "", next: "", confirm: "" },
    onSubmit: async () => {
      t.success("Password diperbarui")
      pw.reset()
    },
  })

  return (
    <AppShell title="Pengaturan" crumbs={[{ label: "Pengaturan" }]}>
      <Tabs defaultValue="profil" variant="boxed">
        <TabsList className="mb-6 flex-wrap">
          <TabsTrigger value="profil" icon={<User />}>
            Profil
          </TabsTrigger>
          <TabsTrigger value="keamanan" icon={<Lock />}>
            Keamanan
          </TabsTrigger>
          <TabsTrigger value="notifikasi" icon={<Bell />}>
            Notifikasi
          </TabsTrigger>
          <TabsTrigger value="tampilan" icon={<Palette />}>
            Tampilan
          </TabsTrigger>
          <TabsTrigger value="billing" icon={<CreditCard />}>
            Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profil">
          <div className="grid gap-6 xl:grid-cols-3">
            <Card padding="lg" className="flex flex-col items-center text-center">
              <Avatar name="Dominica Selina" size="xl" />
              <p className="mt-3 text-base font-bold">Dominica Selina</p>
              <p className="text-xs text-fg-3">Super Admin</p>
              <FileUpload
                className="mt-5 w-full"
                accept="image/*"
                multiple={false}
                variant="compact"
                title="Ganti foto"
                description="PNG/JPG maks 2 MB"
                maxSizeMb={2}
              />
            </Card>
            <Card padding="lg" className="xl:col-span-2">
              <CardHeader title="Informasi profil" subtitle="Validasi memakai zod lewat hook useForm." />
              <form onSubmit={profile.handleSubmit} className="grid gap-4 sm:grid-cols-2">
                <Input label="Nama" required {...profile.field("name")} />
                <Input label="Email" type="email" required {...profile.field("email")} />
                <Input label="Telepon" {...profile.field("phone")} corner="Opsional" />
                <Select
                  label="Zona waktu"
                  defaultValue="wib"
                  options={[
                    { value: "wib", label: "WIB (GMT+7)" },
                    { value: "wita", label: "WITA (GMT+8)" },
                    { value: "wit", label: "WIT (GMT+9)" },
                  ]}
                />
                <Textarea
                  label="Bio"
                  className="sm:col-span-2"
                  corner={`${(profile.values.bio ?? "").length}/160`}
                  {...profile.field("bio")}
                />
                <div className="flex justify-end gap-3 sm:col-span-2">
                  <Button type="button" variant="ghost" onClick={profile.reset}>
                    Reset
                  </Button>
                  <Button type="submit" isLoading={profile.submitting}>
                    Simpan
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="keamanan">
          <div className="grid gap-6 xl:grid-cols-2">
            <Card padding="lg">
              <CardHeader title="Ganti password" />
              <form onSubmit={pw.handleSubmit} className="flex flex-col gap-4">
                <Input label="Password saat ini" type="password" {...pw.field("current")} />
                <Input
                  label="Password baru"
                  type="password"
                  hint="Minimal 8 karakter, ada angka."
                  {...pw.field("next")}
                />
                <Input label="Konfirmasi" type="password" {...pw.field("confirm")} />
                <div className="flex justify-end">
                  <Button type="submit" isLoading={pw.submitting}>
                    Perbarui
                  </Button>
                </div>
              </form>
            </Card>
            <div className="flex flex-col gap-6">
              <Card padding="lg">
                <CardHeader
                  title="Autentikasi dua faktor"
                  subtitle="Lapisan keamanan tambahan saat masuk."
                  action={
                    <Badge tone="success" dot>
                      Aktif
                    </Badge>
                  }
                />
                <Switch label="Aplikasi authenticator" defaultChecked />
                <Divider className="my-4" />
                <Switch label="Kode lewat SMS" />
              </Card>
              <Card padding="lg">
                <CardHeader title="Sesi aktif" />
                <ul className="flex flex-col gap-3 text-sm">
                  {[
                    ["Chrome · Windows", "Jakarta · sekarang", true],
                    ["Safari · iPhone", "Bandung · 2 jam lalu", false],
                  ].map(([d, w, cur]) => (
                    <li
                      key={d as string}
                      className="flex items-center justify-between rounded-2xl bg-surface-2/60 px-4 py-3"
                    >
                      <span>
                        <b>{d as string}</b>
                        <span className="block text-xs text-fg-3">{w as string}</span>
                      </span>
                      {cur ? (
                        <Badge tone="primary" size="sm">
                          Perangkat ini
                        </Badge>
                      ) : (
                        <Button size="xs" variant="ghost">
                          Cabut
                        </Button>
                      )}
                    </li>
                  ))}
                </ul>
              </Card>
              <Card padding="lg" className="ring-1 ring-danger-500/30">
                <CardHeader title="Zona bahaya" subtitle="Hapus akun beserta seluruh datanya." />
                <Button variant="danger" onClick={() => setDel(true)}>
                  Hapus akun
                </Button>
              </Card>
            </div>
          </div>
          <ConfirmDialog
            open={del}
            onClose={() => setDel(false)}
            title="Hapus akun?"
            description="Semua data akan hilang permanen."
            confirmText="Ya, hapus akun"
            onConfirm={() => {
              setDel(false)
              t.error("Demo — akun tidak benar-benar dihapus")
            }}
          />
        </TabsContent>

        <TabsContent value="notifikasi">
          <Card padding="lg" className="max-w-2xl">
            <CardHeader title="Preferensi notifikasi" />
            {[
              ["Aktivitas proyek", "Komentar, penugasan, perubahan status"],
              ["Keamanan", "Login baru, perubahan password"],
              ["Laporan mingguan", "Ringkasan performa tiap Senin"],
              ["Promo & pembaruan", "Fitur baru dan penawaran"],
            ].map(([a, b], i) => (
              <div key={a} className="flex items-center justify-between gap-4 border-b border-line py-4 last:border-0">
                <div>
                  <p className="text-sm font-semibold">{a}</p>
                  <p className="text-xs text-fg-3">{b}</p>
                </div>
                <div className="flex gap-4">
                  <Switch label="Email" defaultChecked={i < 3} size="sm" />
                  <Switch label="Push" defaultChecked={i < 2} size="sm" />
                </div>
              </div>
            ))}
          </Card>
        </TabsContent>

        <TabsContent value="tampilan">
          <div className="grid gap-6 xl:grid-cols-2">
            <Card padding="lg">
              <CardHeader title="Tema" />
              <RadioGroup
                name="theme"
                variant="cards"
                value={theme}
                onChange={(v) => setTheme(v as "light" | "dark")}
                options={[
                  { value: "light", label: "Terang", description: "Kanvas biru-putih lembut" },
                  { value: "dark", label: "Gelap", description: "Navy dalam" },
                ]}
              />
            </Card>
            <Card padding="lg">
              <CardHeader title="Warna brand" subtitle="Contoh pemakaian ColorPicker (demo, tidak mengubah tema)." />
              <ColorPicker label="Primary" value={brand} onChange={setBrand} />
              <div className="mt-4 flex gap-2">
                <span className="h-10 flex-1 rounded-xl" style={{ background: brand }} />
                <span className="h-10 flex-1 rounded-xl opacity-60" style={{ background: brand }} />
                <span className="h-10 flex-1 rounded-xl opacity-30" style={{ background: brand }} />
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="billing">
          <div className="grid gap-6 xl:grid-cols-3">
            <Card variant="primary" padding="lg">
              <p className="text-sm text-white/80">Paket saat ini</p>
              <p className="mt-1 text-3xl font-extrabold">Pro</p>
              <p className="mt-1 text-sm text-white/80">Rp 149rb / bulan · diperpanjang 12 Okt 2026</p>
              <Button variant="dark" size="sm" className="mt-5 bg-white text-primary-700 hover:bg-white/90">
                Kelola paket
              </Button>
            </Card>
            <Card padding="lg" className="xl:col-span-2">
              <CardHeader
                title="Metode pembayaran"
                action={
                  <Button size="xs" variant="soft">
                    Tambah
                  </Button>
                }
              />
              <ul className="flex flex-col gap-3">
                {[
                  ["Visa •••• 4242", "Kedaluwarsa 08/28", true],
                  ["Mastercard •••• 8810", "Kedaluwarsa 01/27", false],
                ].map(([a, b, d]) => (
                  <li
                    key={a as string}
                    className="flex items-center justify-between rounded-2xl bg-surface-2/60 px-4 py-3 text-sm"
                  >
                    <span className="flex items-center gap-3">
                      <CreditCard className="size-5 text-fg-3" />
                      <span>
                        <b>{a as string}</b>
                        <span className="block text-xs text-fg-3">{b as string}</span>
                      </span>
                    </span>
                    {d ? (
                      <Badge tone="primary" size="sm">
                        Utama
                      </Badge>
                    ) : (
                      <Button size="xs" variant="ghost">
                        Jadikan utama
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </AppShell>
  )
}
