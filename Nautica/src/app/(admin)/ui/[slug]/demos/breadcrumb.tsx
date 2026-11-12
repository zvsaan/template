"use client"

import { Breadcrumb, ComponentCard } from "@/components/ui"

export default function Breadcrumbs() {
  return (
    <ComponentCard
      title="Breadcrumb"
      code={`<Breadcrumb items={[{ label: "Proyek", href: "/proyek" }, { label: "Detail" }]} />`}
    >
      <div className="flex flex-col gap-4">
        <Breadcrumb items={[{ label: "Beranda" }]} />
        <Breadcrumb items={[{ label: "Proyek", href: "#" }, { label: "Detail" }]} />
        <Breadcrumb
          items={[{ label: "Proyek", href: "#" }, { label: "Redesign", href: "#" }, { label: "Tugas #12" }]}
        />
      </div>
    </ComponentCard>
  )
}
