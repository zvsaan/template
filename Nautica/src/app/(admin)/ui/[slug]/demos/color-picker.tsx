"use client"

import { useState } from "react"
import { ColorPicker, ComponentCard } from "@/components/ui"

export default function ColorPickers() {
  const [a, setA] = useState("#3b6cff")
  const [b, setB] = useState("#10b981")
  return (
    <ComponentCard
      title="ColorPicker"
      description="Swatch preset + input HEX + native picker."
      code={`<ColorPicker label="Warna" value={c} onChange={setC} />`}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <ColorPicker label="Brand" value={a} onChange={setA} />
        <ColorPicker label="Hanya swatch" value={b} onChange={setB} custom={false} shape="rounded" />
      </div>
      <div className="mt-4 flex gap-3">
        <span className="h-12 flex-1 rounded-2xl" style={{ background: a }} />
        <span className="h-12 flex-1 rounded-2xl" style={{ background: b }} />
      </div>
    </ComponentCard>
  )
}
