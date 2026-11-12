"use client"

import { Section } from "@/components/common/Panel"
import { Accordion, Tab, TabList, TabPanel, TabPanels, Tabs } from "@/components/ui"

export function TabsDemo() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Tabs" description="Tab bar di atas halaman (lihat Pesanan) memakai pola alamat, tab ini berganti isi di tempat.">
        <Tabs defaultValue="ringkasan">
          <TabList>
            <Tab value="ringkasan">Ringkasan</Tab>
            <Tab value="aktivitas">Aktivitas</Tab>
            <Tab value="berkas">Berkas</Tab>
            <Tab value="arsip" disabled>Arsip</Tab>
          </TabList>
          <TabPanels className="mt-4 text-sm text-slate-600 dark:text-fg-secondary">
            <TabPanel value="ringkasan">Ringkasan proyek: 68% selesai, 3 anggota tim.</TabPanel>
            <TabPanel value="aktivitas">5 aktivitas terakhir minggu ini.</TabPanel>
            <TabPanel value="berkas">12 berkas terlampir.</TabPanel>
          </TabPanels>
        </Tabs>
      </Section>
      <Section title="Accordion">
        <Accordion
          defaultOpenIds={["a"]}
          items={[
            { id: "a", title: "Apa itu Zenith?", content: "Template dashboard admin Next.js + NestJS by 7Smarts." },
            { id: "b", title: "Bagaimana mengganti nama aplikasi?", content: "Ubah APP_CONFIG di apps/web/src/lib/app-config.ts." },
            { id: "c", title: "Di mana data dummy?", content: "apps/web/src/data — dibaca lewat apps/web/src/services." },
          ]}
        />
      </Section>
    </div>
  )
}
