"use client"

import { useState } from "react"
import { Download, MoreHorizontal, Pencil, Settings, Trash2 } from "lucide-react"
import { Avatar, Button, ComponentCard, DemoRow, Dropdown, IconButton } from "@/components/ui"

export default function Dropdowns() {
  const [opts, setOpts] = useState({ email: true, push: false, sms: true })
  return (
    <>
      <ComponentCard
        props={[
          { name: "trigger", type: "ReactNode", required: true },
          {
            name: "items",
            type: "DropdownItem[]",
            required: true,
            description: "label, icon, description, shortcut, onSelect, danger, disabled, divider, header, checked",
          },
          { name: "searchable", type: "boolean", description: "Kotak cari di atas menu" },
          { name: "closeOnSelect", type: "boolean", default: "true" },
          { name: "align", type: '"left" | "right"', default: '"right"' },
          { name: "width", type: "string", default: '"min-w-52"' },
        ]}
        title="Dasar"
        description="Ikon, deskripsi, pintasan, divider, item bahaya."
        code={`<Dropdown trigger={<Button>Menu</Button>} items={[\n  { label: "Edit", icon: <Pencil />, shortcut: "⌘E" },\n  { divider: true, label: "" },\n  { label: "Hapus", icon: <Trash2 />, danger: true },\n]} />`}
      >
        <DemoRow>
          <Dropdown
            align="left"
            trigger={<Button variant="outline">Menu kiri</Button>}
            items={[
              { label: "Edit", icon: <Pencil />, shortcut: "⌘E" },
              { label: "Unduh", icon: <Download />, description: "Simpan sebagai PDF" },
              { label: "Nonaktif", icon: <Settings />, disabled: true },
              { divider: true, label: "" },
              { label: "Hapus", icon: <Trash2 />, danger: true, shortcut: "⌫" },
            ]}
          />
          <Dropdown
            trigger={<Button>Menu kanan</Button>}
            items={[{ label: "Profil" }, { label: "Pengaturan" }, { label: "Keluar", danger: true }]}
          />
          <Dropdown
            trigger={
              <IconButton aria-label="x" variant="outline">
                <MoreHorizontal />
              </IconButton>
            }
            items={[{ label: "Opsi 1" }, { label: "Opsi 2" }]}
          />
        </DemoRow>
      </ComponentCard>
      <ComponentCard
        title="Dengan pencarian & seksi"
        description="Ketik untuk memfilter; navigasi ↑↓ Enter."
        code={`<Dropdown searchable width="w-64" items={[{ label: "Tim", header: true }, …]} />`}
      >
        <Dropdown
          align="left"
          searchable
          width="w-64"
          trigger={<Button variant="outline">Pilih anggota…</Button>}
          items={[
            { label: "Desain", header: true },
            { label: "Ayu Lestari", description: "UI Designer", icon: <Avatar name="Ayu Lestari" size="xs" /> },
            { label: "Citra Dewi", description: "UX Researcher", icon: <Avatar name="Citra Dewi" size="xs" /> },
            { label: "Engineering", header: true },
            { label: "Bima Sakti", description: "Frontend", icon: <Avatar name="Bima Sakti" size="xs" /> },
            { label: "Dewi Anggraini", description: "Backend", icon: <Avatar name="Dewi Anggraini" size="xs" /> },
            { label: "Eko Prasetyo", description: "DevOps", icon: <Avatar name="Eko Prasetyo" size="xs" /> },
          ]}
        />
      </ComponentCard>
      <ComponentCard
        title="Item bisa dicentang"
        description="`checked` + `closeOnSelect={false}` untuk menu opsi."
        code={`<Dropdown closeOnSelect={false} items={[{ label: "Email", checked: v.email, onSelect: toggle }]} />`}
      >
        <DemoRow>
          <Dropdown
            align="left"
            closeOnSelect={false}
            trigger={<Button variant="soft">Notifikasi ({Object.values(opts).filter(Boolean).length})</Button>}
            items={[
              { label: "Kirim lewat", header: true },
              { label: "Email", checked: opts.email, onSelect: () => setOpts((o) => ({ ...o, email: !o.email })) },
              { label: "Push", checked: opts.push, onSelect: () => setOpts((o) => ({ ...o, push: !o.push })) },
              { label: "SMS", checked: opts.sms, onSelect: () => setOpts((o) => ({ ...o, sms: !o.sms })) },
            ]}
          />
        </DemoRow>
      </ComponentCard>
    </>
  )
}
