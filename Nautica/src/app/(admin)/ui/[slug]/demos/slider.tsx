"use client"

import { useState } from "react"
import { ComponentCard, Slider } from "@/components/ui"

export default function Sliders() {
  const [a, setA] = useState(40)
  const [b, setB] = useState(2500000)
  return (
    <ComponentCard
      title="Slider"
      code={`<Slider label="Volume" value={v} onChange={setV} format={(v) => \`\${v}%\`} />`}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Slider label="Volume" info="Geser untuk mengatur" value={a} onChange={setA} format={(v) => `${v}%`} />
        <Slider
          label="Budget"
          value={b}
          onChange={setB}
          min={0}
          max={10000000}
          step={100000}
          format={(v) => `${Math.round((v / 1e6) * 10) / 10}jt`}
        />
      </div>
    </ComponentCard>
  )
}
