"use client"

import { Info } from "lucide-react"
import { Accordion, ComponentCard } from "@/components/ui"

export default function Accordions() {
  const items = [
    {
      id: "1",
      title: "Apa itu Nautica?",
      content: "Starter kit dashboard Next.js + Tailwind v4 dengan komponen lengkap.",
      icon: <Info />,
    },
    { id: "2", title: "Bisa ganti warna brand?", content: "Cukup ubah token --color-primary-* di globals.css." },
    {
      id: "3",
      title: "Mendukung dark mode?",
      content: "Ya, semua komponen memakai semantic token yang otomatis menyesuaikan.",
    },
  ]
  return (
    <>
      <ComponentCard title="Bordered (default)" code={`<Accordion items={items} defaultOpen={["1"]} />`}>
        <Accordion items={items} defaultOpen={["1"]} />
      </ComponentCard>
      <ComponentCard title="Separated, multiple" code={`<Accordion items={items} variant="separated" multiple />`}>
        <Accordion items={items} variant="separated" multiple />
      </ComponentCard>
      <ComponentCard title="Plain" code={`<Accordion items={items} variant="plain" />`}>
        <Accordion items={items} variant="plain" />
      </ComponentCard>
    </>
  )
}
