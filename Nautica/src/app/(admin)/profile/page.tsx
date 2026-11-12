"use client"

import { useState } from "react"
import { AtSign, Camera, Globe, Link2, Pencil, Share2 } from "lucide-react"

import { AppShell } from "@/components/layout"
import { Avatar, Badge, Button, Card, IconButton, Input, Modal, Select, Textarea } from "@/components/ui"

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-fg-3">{label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  )
}

export default function ProfilePage() {
  const [edit, setEdit] = useState(false)
  return (
    <AppShell title="Profil" crumbs={[{ label: "Profil Pengguna" }]}>
      <Card padding="none" className="overflow-hidden">
        <div className="h-36 bg-gradient-to-r from-primary-500 via-primary-400 to-info-500" />
        <div className="flex flex-wrap items-end justify-between gap-4 px-6 pb-6">
          <div className="-mt-10 flex items-end gap-4">
            <div className="relative">
              <Avatar
                name="Musharof Chowdhury"
                size="xl"
                className="ring-4 ring-surface rounded-full [&>span]:size-24 [&>span]:text-2xl"
              />
              <IconButton
                aria-label="Ganti foto"
                size="sm"
                variant="primary"
                className="absolute bottom-0 right-0 ring-2 ring-surface"
              >
                <Camera />
              </IconButton>
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-bold">Musharof Chowdhury</h2>
              <p className="text-sm text-fg-3">Team Manager · Jakarta, Indonesia</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {[Globe, AtSign, Link2, Share2].map((I, i) => (
              <IconButton key={i} aria-label="sosial" variant="outline" size="sm">
                <I />
              </IconButton>
            ))}
            <Button variant="outline" leftIcon={<Pencil className="size-4" />} onClick={() => setEdit(true)}>
              Edit
            </Button>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card padding="lg" className="lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Informasi Pribadi</h3>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Pencil className="size-3.5" />}
              onClick={() => setEdit(true)}
            >
              Edit
            </Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Row label="Nama depan" value="Musharof" />
            <Row label="Nama belakang" value="Chowdhury" />
            <Row label="Email" value="musharof@nautica.id" />
            <Row label="Telepon" value="+62 812 3456 7890" />
            <Row label="Bio" value="Team Manager" />
            <Row label="Bergabung" value="12 Maret 2024" />
          </div>
        </Card>
        <Card padding="lg">
          <h3 className="mb-5 text-lg font-semibold">Alamat</h3>
          <div className="flex flex-col gap-5">
            <Row label="Negara" value="Indonesia" />
            <Row label="Kota" value="Jakarta Selatan" />
            <Row label="Kode pos" value="12950" />
            <Row label="NPWP" value="12.345.678.9-012.000" />
          </div>
          <div className="mt-5 flex gap-2">
            <Badge tone="success" dot>
              Terverifikasi
            </Badge>
            <Badge tone="primary">Pro</Badge>
          </div>
        </Card>
      </div>

      <Modal
        open={edit}
        onClose={() => setEdit(false)}
        size="lg"
        title="Edit profil"
        description="Perbarui data diri kamu."
        footer={
          <>
            <Button variant="ghost" onClick={() => setEdit(false)}>
              Batal
            </Button>
            <Button onClick={() => setEdit(false)}>Simpan</Button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Nama depan" defaultValue="Musharof" />
          <Input label="Nama belakang" defaultValue="Chowdhury" />
          <Input label="Email" type="email" defaultValue="musharof@nautica.id" />
          <Input label="Telepon" defaultValue="+62 812 3456 7890" />
          <Select
            label="Negara"
            defaultValue="id"
            options={[
              { value: "id", label: "Indonesia" },
              { value: "sg", label: "Singapura" },
            ]}
          />
          <Input label="Kota" defaultValue="Jakarta Selatan" />
          <Textarea label="Bio" className="sm:col-span-2" defaultValue="Team Manager" />
        </div>
      </Modal>
    </AppShell>
  )
}
