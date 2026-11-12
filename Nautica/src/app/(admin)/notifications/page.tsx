"use client"

import { useState } from "react"
import { CheckCheck, Trash2 } from "lucide-react"

import { AppShell } from "@/components/layout"
import { Button, Card, EmptyState, NotificationList, Tabs, TabsList, TabsTrigger, useToast } from "@/components/ui"
import { allNotifications } from "@/data/notifications"

export default function NotificationsPage() {
  const t = useToast()
  const [items, setItems] = useState(allNotifications)
  const [tab, setTab] = useState("semua")
  const list = tab === "semua" ? items : items.filter((n) => n.unread)
  return (
    <AppShell
      title="Notifikasi"
      crumbs={[{ label: "Notifikasi" }]}
      actions={
        <div className="flex gap-2">
          <Button
            variant="outline"
            leftIcon={<CheckCheck className="size-4" />}
            onClick={() => {
              setItems((s) => s.map((n) => ({ ...n, unread: false })))
              t.success("Semua ditandai sudah dibaca")
            }}
          >
            Tandai semua dibaca
          </Button>
          <Button variant="ghost" leftIcon={<Trash2 className="size-4" />} onClick={() => setItems([])}>
            Bersihkan
          </Button>
        </div>
      }
    >
      <Card padding="none" className="mx-auto max-w-3xl overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Tabs value={tab} defaultValue="semua" onValueChange={setTab} variant="pill">
            <TabsList>
              <TabsTrigger value="semua" count={items.length}>
                Semua
              </TabsTrigger>
              <TabsTrigger value="belum" count={items.filter((n) => n.unread).length}>
                Belum dibaca
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        {list.length ? (
          <NotificationList items={list} />
        ) : (
          <EmptyState title="Tidak ada notifikasi" description="Kamu sudah membaca semuanya." className="py-16" />
        )}
      </Card>
    </AppShell>
  )
}
