"use client"

import { useState } from "react"
import { ComponentCard, Pagination } from "@/components/ui"

export default function Paginations() {
  const [p, setP] = useState(3)
  const [q, setQ] = useState(1)
  const [r, setR] = useState(5)
  return (
    <ComponentCard
      title="Pagination"
      description="Varian default / outline / simple, siblingCount, tombol awal-akhir, ukuran."
      code={`<Pagination page={p} totalPages={12} onChange={setP} siblingCount={2} showEdges />`}
    >
      <div className="flex flex-col gap-4">
        <Pagination page={p} totalPages={12} onChange={setP} />
        <Pagination page={p} totalPages={12} onChange={setP} siblingCount={2} showEdges variant="outline" />
        <Pagination page={q} totalPages={5} onChange={setQ} size="sm" />
        <Pagination page={r} totalPages={20} onChange={setR} variant="simple" />
      </div>
    </ComponentCard>
  )
}
