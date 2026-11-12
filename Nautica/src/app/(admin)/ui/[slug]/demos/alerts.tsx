"use client"

import { Alert, ComponentCard } from "@/components/ui"

export default function Alerts() {
  return (
    <>
      <ComponentCard
        title="Soft"
        description="Latar tint, ikon otomatis sesuai tone."
        code={`<Alert tone="success" title="Berhasil">Perubahan sudah disimpan.</Alert>`}
      >
        <div className="flex flex-col gap-3">
          <Alert tone="success" title="Berhasil">
            Perubahan sudah disimpan.
          </Alert>
          <Alert tone="warning" title="Perhatian">
            Kuota penyimpanan hampir penuh.
          </Alert>
          <Alert tone="danger" title="Gagal">
            Tidak bisa terhubung ke server.
          </Alert>
          <Alert tone="info" title="Info">
            Pembaruan tersedia versi 2.1.
          </Alert>
        </div>
      </ComponentCard>
      <ComponentCard
        title="Banner + tombol tutup"
        code={`<Alert tone="danger" variant="banner" onClose={() => {}}>Sesi berakhir.</Alert>`}
      >
        <div className="flex flex-col gap-3">
          <Alert tone="success" variant="banner" onClose={() => {}}>
            Pembayaran diterima.
          </Alert>
          <Alert tone="danger" variant="banner" onClose={() => {}}>
            Sesi kamu telah berakhir.
          </Alert>
        </div>
      </ComponentCard>
    </>
  )
}
