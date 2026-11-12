"use client"

import { Button, ComponentCard, DemoRow, Popover } from "@/components/ui"

export default function Popovers() {
  return (
    <ComponentCard
      title="Popover (klik)"
      code={`<Popover title="Judul" trigger={<Button>Buka</Button>}>Konten…</Popover>`}
    >
      <DemoRow>
        {(["top", "bottom", "left", "right"] as const).map((s) => (
          <Popover key={s} side={s} title="Judul popover" trigger={<Button variant="outline">{s}</Button>}>
            Konten popover bisa berisi teks panjang, tautan, dan elemen lain.
          </Popover>
        ))}
      </DemoRow>
    </ComponentCard>
  )
}
