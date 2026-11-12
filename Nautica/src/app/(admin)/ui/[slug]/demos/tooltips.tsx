"use client"

import { Info } from "lucide-react"
import { Button, ComponentCard, DemoRow, IconButton, Tooltip } from "@/components/ui"

export default function Tooltips() {
  return (
    <ComponentCard
      title="Tooltip (hover)"
      description="4 sisi, varian dark/light, teks panjang dengan `wrap`."
      code={`<Tooltip content="Pengaturan" side="bottom" variant="light"><IconButton …/></Tooltip>`}
    >
      <DemoRow>
        {(["top", "bottom", "left", "right"] as const).map((s) => (
          <Tooltip key={s} side={s} content={`Tooltip ${s}`}>
            <Button variant="outline">{s}</Button>
          </Tooltip>
        ))}
        <Tooltip content="Varian terang" variant="light">
          <Button variant="soft">Light</Button>
        </Tooltip>
        <Tooltip wrap content="Teks tooltip yang cukup panjang akan membungkus ke beberapa baris.">
          <IconButton aria-label="i" variant="soft">
            <Info />
          </IconButton>
        </Tooltip>
      </DemoRow>
    </ComponentCard>
  )
}
