"use client"

import { useState } from "react"
import { Button, ComponentCard, ConfirmDialog, DemoRow, Drawer, Modal } from "@/components/ui"

export default function Modals() {
  const [size, setSize] = useState<"sm" | "md" | "lg" | "xl" | "full" | null>(null)
  const [drawer, setDrawer] = useState<"left" | "right" | null>(null)
  const [confirm, setConfirm] = useState<"danger" | "warning" | "success" | null>(null)
  const [busy, setBusy] = useState(false)
  return (
    <>
      <ComponentCard
        title="Modal"
        description="Ukuran sm, md, lg, xl, full. Esc / klik luar menutup."
        code={`<Modal open={open} onClose={close} size="lg" title="Judul" footer={<Button>Simpan</Button>}>…</Modal>`}
      >
        <DemoRow>
          {(["sm", "md", "lg", "xl", "full"] as const).map((s) => (
            <Button key={s} variant="outline" onClick={() => setSize(s)}>
              Modal {s}
            </Button>
          ))}
        </DemoRow>
        <Modal
          open={!!size}
          onClose={() => setSize(null)}
          size={size ?? "md"}
          title="Judul modal"
          description="Deskripsi singkat modal."
          footer={
            <>
              <Button variant="ghost" onClick={() => setSize(null)}>
                Batal
              </Button>
              <Button onClick={() => setSize(null)}>Simpan</Button>
            </>
          }
        >
          <p className="text-sm text-fg-2">
            Isi modal ukuran <b>{size}</b>.
          </p>
        </Modal>
      </ComponentCard>
      <ComponentCard
        title="ConfirmDialog"
        description="Dialog konfirmasi siap pakai dengan state loading."
        code={`<ConfirmDialog open tone="danger" title="Hapus item?" onConfirm={async () => { await del() }} />`}
      >
        <DemoRow>
          <Button variant="danger" onClick={() => setConfirm("danger")}>
            Hapus…
          </Button>
          <Button variant="outline" onClick={() => setConfirm("warning")}>
            Keluar…
          </Button>
          <Button variant="success" onClick={() => setConfirm("success")}>
            Publikasikan…
          </Button>
        </DemoRow>
        <ConfirmDialog
          open={!!confirm}
          tone={confirm ?? "danger"}
          loading={busy}
          onClose={() => setConfirm(null)}
          title={
            confirm === "danger"
              ? "Hapus item ini?"
              : confirm === "warning"
                ? "Keluar tanpa menyimpan?"
                : "Publikasikan sekarang?"
          }
          description="Tindakan ini tidak bisa dibatalkan."
          confirmText={confirm === "danger" ? "Ya, hapus" : "Ya, lanjutkan"}
          onConfirm={async () => {
            setBusy(true)
            await new Promise((r) => setTimeout(r, 900))
            setBusy(false)
            setConfirm(null)
          }}
        />
      </ComponentCard>
      <ComponentCard title="Drawer" code={`<Drawer open side="right" title="Filter">…</Drawer>`}>
        <DemoRow>
          <Button onClick={() => setDrawer("right")}>Drawer kanan</Button>
          <Button variant="soft" onClick={() => setDrawer("left")}>
            Drawer kiri
          </Button>
        </DemoRow>
        <Drawer open={!!drawer} side={drawer ?? "right"} onClose={() => setDrawer(null)} title="Panel samping">
          <p className="text-sm text-fg-2">Konten drawer.</p>
        </Drawer>
      </ComponentCard>
    </>
  )
}
