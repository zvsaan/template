"use client"

import { notFound, useParams } from "next/navigation"

import { AppShell } from "@/components/layout"
import { DEMOS } from "./demos"

export default function UiElementPage() {
  const { slug } = useParams<{ slug: string }>()
  const demo = DEMOS[slug]
  if (!demo) notFound()
  return (
    <AppShell title={demo.title} crumbs={[{ label: "UI Elements" }, { label: demo.title }]}>
      <div className="grid gap-6 xl:grid-cols-2">
        <demo.component />
      </div>
    </AppShell>
  )
}
