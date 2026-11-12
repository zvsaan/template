"use client"

import { Bell, Settings, Radio as RadioIcon, Users, Zap } from "lucide-react"
import { ComponentCard, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui"

export default function TabsDemo() {
  return (
    <>
      <ComponentCard
        title="Pill (default) — ikon & count"
        code={`<TabsTrigger value="a" icon={<Users />} count={12}>Anggota</TabsTrigger>`}
      >
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a" icon={<Users />} count={12}>
              Anggota
            </TabsTrigger>
            <TabsTrigger value="b" icon={<Bell />} count={3}>
              Notifikasi
            </TabsTrigger>
            <TabsTrigger value="c" icon={<Settings />}>
              Pengaturan
            </TabsTrigger>
            <TabsTrigger value="d" disabled>
              Nonaktif
            </TabsTrigger>
          </TabsList>
          <TabsContent value="a">
            <p className="text-sm text-fg-2">Daftar anggota.</p>
          </TabsContent>
          <TabsContent value="b">
            <p className="text-sm text-fg-2">Notifikasi.</p>
          </TabsContent>
          <TabsContent value="c">
            <p className="text-sm text-fg-2">Pengaturan.</p>
          </TabsContent>
        </Tabs>
      </ComponentCard>
      <ComponentCard
        title="Underline · Segmented · Boxed · fullWidth · sm"
        code={`<Tabs variant="segmented" fullWidth size="sm">…</Tabs>`}
      >
        <div className="flex flex-col gap-5">
          <Tabs defaultValue="a" variant="underline">
            <TabsList>
              <TabsTrigger value="a">Semua</TabsTrigger>
              <TabsTrigger value="b" count={8}>
                Aktif
              </TabsTrigger>
              <TabsTrigger value="c">Arsip</TabsTrigger>
            </TabsList>
          </Tabs>
          <Tabs defaultValue="a" variant="segmented" fullWidth>
            <TabsList>
              <TabsTrigger value="a">Hari</TabsTrigger>
              <TabsTrigger value="b">Minggu</TabsTrigger>
              <TabsTrigger value="c">Bulan</TabsTrigger>
            </TabsList>
          </Tabs>
          <Tabs defaultValue="a" variant="boxed" size="sm">
            <TabsList>
              <TabsTrigger value="a" icon={<RadioIcon />}>
                Radio
              </TabsTrigger>
              <TabsTrigger value="b" icon={<Zap />}>
                Cepat
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </ComponentCard>
    </>
  )
}
