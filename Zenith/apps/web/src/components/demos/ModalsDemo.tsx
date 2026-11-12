"use client"

import { useState } from "react"

import { Section } from "@/components/common/Panel"
import { Button, Input, Modal, useConfirm, useToast } from "@/components/ui"

type Ukuran = "sm" | "md" | "lg" | "xl"

export function ModalsDemo() {
  const toast = useToast()
  const confirm = useConfirm()
  const [ukuran, setUkuran] = useState<Ukuran | null>(null)
  const [form, setForm] = useState(false)

  const hapus = async () => {
    const ok = await confirm({ title: "Hapus data ini?", message: "Tindakan ini tidak bisa dibatalkan.", confirmLabel: "Hapus", tone: "danger" })
    toast[ok ? "success" : "info"](ok ? "Data dihapus (demo)" : "Dibatalkan")
  }

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <Section title="Ukuran">
        <div className="flex flex-wrap gap-2">
          {(["sm", "md", "lg", "xl"] as Ukuran[]).map((u) => (
            <Button key={u} variant="outline" onClick={() => setUkuran(u)}>{u.toUpperCase()}</Button>
          ))}
        </div>
      </Section>
      <Section title="Dialog Konfirmasi" description="useConfirm() — mengembalikan Promise<boolean>.">
        <Button variant="danger" onClick={hapus}>Hapus Data</Button>
      </Section>
      <Section title="Modal Form">
        <Button onClick={() => setForm(true)}>Buka Form</Button>
      </Section>

      <Modal isOpen={ukuran !== null} onClose={() => setUkuran(null)} size={ukuran ?? "md"} title={`Modal ${ukuran?.toUpperCase()}`} subtitle="Tekan Esc atau klik di luar untuk menutup." footer={<Button onClick={() => setUkuran(null)}>Tutup</Button>}>
        <p className="text-sm text-slate-600 dark:text-fg-secondary">Isi modal bebas: teks, form, tabel, atau gambar.</p>
      </Modal>
      <Modal
        isOpen={form}
        onClose={() => setForm(false)}
        title="Tambah Catatan"
        footer={
          <>
            <Button variant="outline" onClick={() => setForm(false)}>Batal</Button>
            <Button onClick={() => { setForm(false); toast.success("Catatan tersimpan (demo)") }}>Simpan</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Judul" autoFocus />
          <Input label="Keterangan" />
        </div>
      </Modal>
    </div>
  )
}
