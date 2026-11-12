"use client"

import { Zap } from "lucide-react"
import { Badge, ComponentCard, Timeline } from "@/components/ui"

export default function Timelines() {
  return (
    <ComponentCard
      title="Timeline"
      description="Tone, ikon, waktu, badge."
      code={`<Timeline items={[{ title: "Dikirim", time: "14.00", tone: "info", badge: <Badge size="sm">Baru</Badge> }]} />`}
    >
      <Timeline
        items={[
          { title: "Pesanan dibuat", description: "Menunggu pembayaran", time: "08.00", tone: "primary" },
          {
            title: "Pembayaran diterima",
            time: "09.15",
            tone: "success",
            badge: (
              <Badge size="sm" tone="success">
                Lunas
              </Badge>
            ),
          },
          { title: "Dikemas", description: "Gudang Jakarta", time: "11.30", tone: "warning" },
          { title: "Dalam pengiriman", time: "14.00", tone: "info", icon: <Zap /> },
          { title: "Selesai", time: "—", tone: "neutral" },
        ]}
      />
    </ComponentCard>
  )
}
