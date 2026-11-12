"use client"

import { AreaChartCard } from "@/components/ui/charts"
import { CodeBlock, ComponentCard, Divider, Kbd } from "@/components/ui"

export default function Typography() {
  return (
    <>
      <ComponentCard title="Heading">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-extrabold">Heading 1 — 36px</h1>
          <h2 className="text-3xl font-bold">Heading 2 — 30px</h2>
          <h3 className="text-2xl font-bold">Heading 3 — 24px</h3>
          <h4 className="text-xl font-semibold">Heading 4 — 20px</h4>
          <h5 className="text-lg font-semibold">Heading 5 — 18px</h5>
          <h6 className="text-base font-semibold">Heading 6 — 16px</h6>
          <p className="text-brand-gradient text-3xl font-extrabold">Teks gradien brand</p>
        </div>
      </ComponentCard>
      <ComponentCard title="Teks, warna, Kbd, Divider, CodeBlock">
        <div className="flex flex-col gap-2 text-sm">
          <p className="text-fg">text-fg — teks utama</p>
          <p className="text-fg-2">text-fg-2 — teks sekunder</p>
          <p className="text-fg-3">text-fg-3 — teks redup / placeholder</p>
          <p className="font-semibold text-primary-600">text-primary-600 — tautan / aksen</p>
          <p>
            <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> — komponen Kbd
          </p>
        </div>
        <Divider label="Divider dengan label" className="my-4" />
        <CodeBlock
          code={`import { Button } from "@/components/ui"\n\n<Button variant="primary" size="lg">Simpan</Button>`}
        />
      </ComponentCard>
      <ComponentCard title="Sparkline di kartu">
        <AreaChartCard
          data={Array.from({ length: 10 }, (_, i) => ({ x: `${i}`, y: [4, 8, 6, 12, 10, 16, 14, 20, 18, 24][i] }))}
          xKey="x"
          series={[{ key: "y" }]}
          height={120}
        />
      </ComponentCard>
    </>
  )
}
