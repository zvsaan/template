"use client"

import { useState } from "react"
import { ComponentCard, DemoRow, Rating } from "@/components/ui"

export default function Ratings() {
  const [v, setV] = useState(3)
  const [h, setH] = useState(3.5)
  return (
    <ComponentCard
      title="Rating"
      description="Half-star, hover preview, read-only, ukuran, warna kustom."
      code={`<Rating value={v} onChange={setV} allowHalf showValue />`}
    >
      <DemoRow label="Interaktif">
        <Rating value={v} onChange={setV} showValue />
      </DemoRow>
      <DemoRow label="Setengah bintang">
        <Rating value={h} onChange={setH} allowHalf showValue size="lg" />
      </DemoRow>
      <DemoRow label="Read-only & warna">
        <Rating value={4} size="sm" readOnly />
        <Rating value={2.5} readOnly allowHalf />
        <Rating value={5} readOnly color="fill-danger-500 text-danger-500" />
      </DemoRow>
    </ComponentCard>
  )
}
