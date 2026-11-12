"use client"

import { useState } from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/cn"
import { AppShell } from "@/components/layout"
import { Badge, Button, Card, Tabs, TabsList, TabsTrigger } from "@/components/ui"
import { plans } from "@/data/pricing"

export default function PricingPage() {
  const [cycle, setCycle] = useState("m")
  return (
    <AppShell title="Harga" crumbs={[{ label: "Halaman" }, { label: "Harga" }]}>
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-bold">Pilih paket yang pas</h2>
        <p className="mt-2 text-fg-3">Upgrade kapan saja, batalkan kapan saja.</p>
        <Tabs value={cycle} defaultValue="m" onValueChange={setCycle} variant="pill" className="mt-6 inline-block">
          <TabsList>
            <TabsTrigger value="m">Bulanan</TabsTrigger>
            <TabsTrigger value="y">
              Tahunan{" "}
              <Badge size="sm" tone="success" className="ml-1">
                -17%
              </Badge>
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <Card
              key={p.name}
              padding="lg"
              className={cn("relative text-left", p.popular && "border-primary-500 ring-4 ring-primary-500/10")}
            >
              {p.popular && (
                <Badge tone="primary" variant="solid" className="absolute -top-3 left-6">
                  Paling populer
                </Badge>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-sm text-fg-3">{p.desc}</p>
              <p className="mt-5 text-4xl font-bold">
                {p.m === 0 ? "Gratis" : `Rp ${cycle === "m" ? p.m : p.y}rb`}
                <span className="text-sm font-normal text-fg-3">
                  {p.m === 0 ? "" : cycle === "m" ? "/bulan" : "/tahun"}
                </span>
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-sm">
                {p.feats.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="size-4 text-success-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button fullWidth className="mt-8" variant={p.popular ? "primary" : "outline"}>
                Pilih {p.name}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
