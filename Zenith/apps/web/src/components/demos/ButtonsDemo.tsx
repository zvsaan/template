"use client"

import { useState } from "react"
import { Download, Plus, Save, Trash2 } from "lucide-react"

import { Section } from "@/components/common/Panel"
import { Button } from "@/components/ui"

const VARIAN = ["primary", "secondary", "outline", "ghost", "success", "warning", "danger", "info"] as const

export function ButtonsDemo() {
  const [memuat, setMemuat] = useState(false)
  const coba = () => {
    setMemuat(true)
    setTimeout(() => setMemuat(false), 1500)
  }

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Varian">
        <div className="flex flex-wrap gap-2">
          {VARIAN.map((v) => (
            <Button key={v} variant={v} className="capitalize">{v}</Button>
          ))}
        </div>
      </Section>
      <Section title="Ukuran">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">Kecil</Button>
          <Button size="md">Sedang</Button>
          <Button size="lg">Besar</Button>
          <Button size="xl">Ekstra</Button>
        </div>
      </Section>
      <Section title="Dengan Ikon & Pintasan">
        <div className="flex flex-wrap gap-2">
          <Button leftIcon={<Plus className="h-4 w-4" />} pintasan="Ctrl+N">Tambah</Button>
          <Button variant="outline" leftIcon={<Save className="h-4 w-4" />} pintasan="Ctrl+S">Simpan</Button>
          <Button variant="outline" rightIcon={<Download className="h-4 w-4" />}>Unduh</Button>
          <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>Hapus</Button>
        </div>
      </Section>
      <Section title="Status">
        <div className="flex flex-wrap gap-2">
          <Button isLoading={memuat} loadingText="Menyimpan..." onClick={coba}>Klik untuk memuat</Button>
          <Button disabled>Nonaktif</Button>
          <Button fullWidth variant="secondary">Lebar penuh</Button>
        </div>
      </Section>
    </div>
  )
}
