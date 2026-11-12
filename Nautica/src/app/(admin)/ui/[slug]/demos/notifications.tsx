"use client"

import { Button, ComponentCard, DemoRow, NotificationList, useToast } from "@/components/ui"
import { notifications } from "@/data/notifications"

export default function Notifications() {
  const t = useToast()
  return (
    <>
      <ComponentCard
        title="Toast"
        description="`useToast()` → toast/success/error/warning/info/dismiss. Ada action, durasi, posisi."
        code={`const t = useToast()\nt.success("Tersimpan!", "Perubahan disimpan.")\nt.toast({ tone: "info", title: "Undo?", action: { label: "Batalkan", onClick } , duration: 8000, position: "top-center" })`}
      >
        <DemoRow>
          <Button variant="soft" onClick={() => t.success("Tersimpan!", "Perubahan berhasil disimpan.")}>
            Sukses
          </Button>
          <Button variant="outline" onClick={() => t.info("Info", "Ada 3 pembaruan baru.")}>
            Info
          </Button>
          <Button variant="outline" onClick={() => t.warning("Peringatan", "Kuota hampir habis.")}>
            Warning
          </Button>
          <Button variant="danger" onClick={() => t.error("Gagal", "Coba lagi nanti.")}>
            Gagal
          </Button>
        </DemoRow>
        <DemoRow label="Dengan aksi & posisi">
          <Button
            variant="outline"
            onClick={() =>
              t.toast({
                tone: "info",
                title: "Item dihapus",
                description: "Kamu bisa membatalkannya.",
                action: { label: "Batalkan", onClick: () => t.success("Dikembalikan") },
                duration: 8000,
              })
            }
          >
            Dengan tombol aksi
          </Button>
          <Button
            variant="outline"
            onClick={() => t.toast({ tone: "success", title: "Di atas tengah", position: "top-center" })}
          >
            Posisi top-center
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              t.toast({ tone: "warning", title: "Tidak hilang sendiri", description: "Tutup manual.", duration: 0 })
            }
          >
            Persisten
          </Button>
        </DemoRow>
      </ComponentCard>
      <ComponentCard
        title="Daftar notifikasi"
        description="Dipakai juga di dropdown lonceng topbar."
        code={`<NotificationList items={items} />`}
      >
        <div className="-m-6">
          <NotificationList items={notifications} />
        </div>
      </ComponentCard>
    </>
  )
}
