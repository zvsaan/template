"use client"

import { useMemo, useState } from "react"
import { CreditCard, HelpCircle, Search, Shield, Zap } from "lucide-react"

import { AppShell } from "@/components/layout"
import { Accordion, Button, Card, EmptyState, Input, Tabs, TabsList, TabsTrigger } from "@/components/ui"
import { faqs } from "@/data/faq"

const cats = [
  { id: "semua", label: "Semua", icon: HelpCircle },
  { id: "umum", label: "Umum", icon: Zap },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "keamanan", label: "Keamanan", icon: Shield },
  { id: "teknis", label: "Teknis", icon: HelpCircle },
]

export default function FaqPage() {
  const [q, setQ] = useState("")
  const [cat, setCat] = useState("semua")
  const list = useMemo(
    () =>
      faqs.filter(
        (f) => (cat === "semua" || f.cat === cat) && (!q || (f.q + f.a).toLowerCase().includes(q.toLowerCase())),
      ),
    [q, cat],
  )
  return (
    <AppShell title="Pusat Bantuan" crumbs={[{ label: "Halaman" }, { label: "faqs" }]}>
      <Card variant="primary" padding="lg" className="mb-6 text-center">
        <h2 className="text-2xl font-extrabold">Ada yang bisa kami bantu?</h2>
        <p className="mt-1 text-white/80">Cari jawaban atau jelajahi kategori di bawah.</p>
        <div className="mx-auto mt-5 max-w-lg">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari pertanyaan…"
            leftIcon={<Search />}
            size="lg"
            clearable
            className="border-0 shadow-card"
          />
        </div>
      </Card>
      <Tabs value={cat} defaultValue="semua" onValueChange={setCat} variant="pill" className="mb-6">
        <TabsList className="flex-wrap">
          {cats.map((c) => (
            <TabsTrigger
              key={c.id}
              value={c.id}
              icon={<c.icon />}
              count={c.id === "semua" ? faqs.length : faqs.filter((f) => f.cat === c.id).length}
            >
              {c.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      {list.length ? (
        <Accordion variant="separated" items={list.map((f, i) => ({ id: String(i), title: f.q, content: f.a }))} />
      ) : (
        <EmptyState
          title="Tidak ada hasil"
          description={`Tidak ada pertanyaan yang cocok dengan “${q}”.`}
          action={
            <Button variant="soft" onClick={() => setQ("")}>
              Hapus pencarian
            </Button>
          }
        />
      )}
      <Card padding="lg" className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-base font-bold">Masih butuh bantuan?</p>
          <p className="text-sm text-fg-3">Tim kami membalas dalam 1×24 jam kerja.</p>
        </div>
        <Button>Hubungi dukungan</Button>
      </Card>
    </AppShell>
  )
}
