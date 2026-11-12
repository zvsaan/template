"use client"

import { useState } from "react"
import { Briefcase, Mail, MapPin, Phone, Save, UserRound } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { Section } from "@/components/common/Panel"
import { Avatar, Badge, Button, Input, KeyboardForm, Tab, TabList, TabPanel, TabPanels, Tabs, Textarea, useToast } from "@/components/ui"
import { DEMO_USER } from "@/lib/app-config"
import { VARIAN_PROYEK } from "@/lib/status"
import type { ProjectRow } from "@/services/projects"

const AKTIVITAS = [
  { waktu: "09:12", teks: "Menyetujui pesanan SO-2610-018" },
  { waktu: "08:45", teks: "Memperbarui progres Portal Layanan Pelanggan" },
  { waktu: "Kemarin", teks: "Mengundang Fajar Nugraha sebagai Sales" },
  { waktu: "Senin", teks: "Membuat proyek Tracking Armada Real-time" },
]

export function ProfileView({ projects }: { projects: ProjectRow[] }) {
  const toast = useToast()
  const [nama, setNama] = useState(DEMO_USER.name)
  const [bio, setBio] = useState("Memimpin tim produk dan memastikan setiap proyek selesai tepat waktu.")
  const simpan = () => toast.success("Profil tersimpan (demo)")

  return (
    <div className="space-y-5">
      <ListHeader icon={UserRound} title="Profil" description="Informasi akun dan aktivitas terbaru." breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Profil" }]} />

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 shadow-2xs dark:border-line dark:bg-surface">
        <div className="h-32 bg-gradient-to-r from-[#0a2540] via-[#13308a] to-indigo-600" />
        <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="-mt-10 flex items-end gap-4">
            <Avatar name={nama} size="xl" status="online" className="ring-4 ring-white dark:ring-surface" />
            <div className="pb-1">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-fg">{nama}</h2>
              <p className="text-sm text-slate-500 dark:text-fg-muted">{DEMO_USER.role} · Jakarta</p>
            </div>
          </div>
          <div className="flex gap-6 text-center">
            {[["Proyek", projects.length], ["Pesanan", 42], ["Tim", 8]].map(([l, v]) => (
              <div key={l}>
                <p className="text-lg font-black text-slate-900 dark:text-fg">{v}</p>
                <p className="text-xs text-slate-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="space-y-5">
          <Section title="Tentang">
            <p className="text-sm text-slate-600 dark:text-fg-secondary">{bio}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-fg-secondary">
              <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-slate-400" />{DEMO_USER.email}</li>
              <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-slate-400" />+62 812 3456 7890</li>
              <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-slate-400" />Jakarta Selatan, Indonesia</li>
              <li className="flex items-center gap-2.5"><Briefcase className="h-4 w-4 text-slate-400" />PT Zenith Digital Nusantara</li>
            </ul>
          </Section>
          <Section title="Aktivitas Terbaru">
            <ol className="relative space-y-4 border-l border-slate-200 pl-5 dark:border-line">
              {AKTIVITAS.map((a) => (
                <li key={a.teks} className="relative">
                  <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-blue-600 ring-4 ring-white dark:ring-surface" />
                  <p className="text-sm text-slate-700 dark:text-fg-secondary">{a.teks}</p>
                  <p className="text-[11px] text-slate-400">{a.waktu}</p>
                </li>
              ))}
            </ol>
          </Section>
        </div>

        <div className="xl:col-span-2">
          <Tabs defaultValue="proyek">
            <TabList>
              <Tab value="proyek">Proyek</Tab>
              <Tab value="edit">Ubah Profil</Tab>
            </TabList>
            <TabPanels className="mt-4">
              <TabPanel value="proyek">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {projects.map((p) => (
                    <div key={p.id} className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 dark:border-line dark:bg-surface">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-bold text-slate-900 dark:text-fg">{p.nama}</p>
                        <Badge variant={VARIAN_PROYEK[p.status]} size="sm">{p.status}</Badge>
                      </div>
                      <p className="text-xs text-slate-500">{p.klien.perusahaan}</p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/5">
                        <div className="h-full rounded-full bg-blue-600" style={{ width: `${p.progres}%` }} />
                      </div>
                      <p className="mt-1 text-right text-[11px] font-semibold text-slate-500">{p.progres}%</p>
                    </div>
                  ))}
                </div>
              </TabPanel>
              <TabPanel value="edit">
                <Section title="Ubah Profil" description="Enter untuk pindah isian.">
                  <KeyboardForm onSubmit={simpan} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input label="Nama lengkap" value={nama} onChange={(e) => setNama(e.target.value)} />
                    <Input label="Email" type="email" defaultValue={DEMO_USER.email} />
                    <Input label="Telepon" defaultValue="+62 812 3456 7890" />
                    <Input label="Jabatan" defaultValue={DEMO_USER.role} />
                    <div className="sm:col-span-2">
                      <Textarea label="Bio" rows={3} value={bio} onChange={(e) => setBio(e.target.value)} />
                    </div>
                  </KeyboardForm>
                  <div className="mt-5 flex justify-end">
                    <Button leftIcon={<Save className="h-4 w-4" />} onClick={simpan}>Simpan</Button>
                  </div>
                </Section>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
