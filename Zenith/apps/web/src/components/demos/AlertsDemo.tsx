"use client"

import { useState } from "react"

import { Section } from "@/components/common/Panel"
import { Alert, Button } from "@/components/ui"

export function AlertsDemo() {
  const [tampil, setTampil] = useState(true)
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Varian">
        <div className="space-y-3">
          <Alert variant="info" title="Info">Versi baru tersedia. Muat ulang untuk memperbarui.</Alert>
          <Alert variant="success" title="Berhasil">Data berhasil disimpan.</Alert>
          <Alert variant="warning" title="Perhatian">Langganan berakhir dalam 3 hari.</Alert>
          <Alert variant="error" title="Galat">Gagal menghubungi server.</Alert>
        </div>
      </Section>
      <Section title="Tanpa Judul & Bisa Ditutup">
        <div className="space-y-3">
          <Alert variant="info">Pesan singkat tanpa judul.</Alert>
          {tampil ? (
            <Alert variant="warning" onClose={() => setTampil(false)}>Alert ini bisa ditutup dengan tombol ×.</Alert>
          ) : (
            <Button size="sm" variant="outline" onClick={() => setTampil(true)}>Tampilkan lagi</Button>
          )}
        </div>
      </Section>
    </div>
  )
}
