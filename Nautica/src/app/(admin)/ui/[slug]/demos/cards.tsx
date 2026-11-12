"use client"

import { Bell, Download, Users } from "lucide-react"
import { Card, CardHeader, ComponentCard, StatCard } from "@/components/ui"

export default function Cards() {
  return (
    <>
      <ComponentCard title="Varian Card" code={`<Card variant="primary" hoverable>…</Card>`}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader title="Default" subtitle="Bayangan halus" />
            Konten kartu.
          </Card>
          <Card variant="flat">
            <CardHeader title="Flat" subtitle="Hanya border" />
            Konten kartu.
          </Card>
          <Card variant="tinted">
            <CardHeader title="Tinted" subtitle="Latar abu" />
            Konten kartu.
          </Card>
          <Card variant="outline">
            <CardHeader title="Outline" subtitle="Putus-putus" />
            Konten kartu.
          </Card>
          <Card variant="primary">
            <CardHeader title="Primary" />
            Gradien biru.
          </Card>
          <Card variant="accent">
            <CardHeader title="Accent" />
            Gradien cyan.
          </Card>
          <Card variant="dark">
            <CardHeader title="Dark" />
            Kontras tinggi.
          </Card>
          <Card hoverable>
            <CardHeader title="Hoverable" subtitle="Terangkat saat hover" />
            Coba arahkan kursor.
          </Card>
        </div>
      </ComponentCard>
      <ComponentCard
        title="StatCard"
        code={`<StatCard label="Pelanggan" value="3.782" delta={11} icon={<Users />} tone="success" />`}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard label="Pelanggan" value="3.782" delta={11.01} icon={<Users />} />
          <StatCard label="Pesanan" value="5.359" delta={-9.05} icon={<Download />} tone="success" />
          <StatCard label="Pendapatan" value="Rp 33jt" delta={12} icon={<Bell />} tone="primary" variant="filled" />
        </div>
      </ComponentCard>
    </>
  )
}
