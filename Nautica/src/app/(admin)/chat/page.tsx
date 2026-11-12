"use client"

import { useState } from "react"
import { MoreVertical, Phone, Search, Video } from "lucide-react"

import { cn } from "@/lib/cn"
import { AppShell } from "@/components/layout"
import { contacts, initialMessages } from "@/data/chat"
import { Avatar, Badge, Card, ChatPanel, IconButton, Input, type ChatMessage } from "@/components/ui"

export default function ChatPage() {
  const [active, setActive] = useState(0)
  const [msgs, setMsgs] = useState<ChatMessage[]>(initialMessages)
  const c = contacts[active]
  return (
    <AppShell title="Chat" crumbs={[{ label: "Support" }, { label: "Chat" }]}>
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <Card padding="none" className="overflow-hidden">
          <div className="p-4">
            <Input placeholder="Cari kontak…" leftIcon={<Search />} size="sm" />
          </div>
          <ul className="max-h-[560px] divide-y divide-line overflow-y-auto">
            {contacts.map((ct, i) => (
              <li key={ct.name}>
                <button
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-2",
                    i === active && "bg-primary-25 dark:bg-primary-500/10",
                  )}
                >
                  <Avatar name={ct.name} status={ct.status} />
                  <div className="min-w-0 flex-1">
                    <p className="flex justify-between text-sm">
                      <b className="truncate">{ct.name}</b>
                      <span className="text-xs text-fg-3">{ct.time}</span>
                    </p>
                    <p className="truncate text-xs text-fg-3">{ct.last}</p>
                  </div>
                  {ct.unread && (
                    <Badge tone="primary" variant="solid" size="sm">
                      {ct.unread}
                    </Badge>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </Card>
        <Card padding="none" className="flex h-[640px] flex-col">
          <div className="flex items-center gap-3 border-b border-line px-5 py-3">
            <Avatar name={c.name} status={c.status} />
            <div className="flex-1">
              <p className="text-sm font-semibold">{c.name}</p>
              <p className="text-xs text-fg-3 capitalize">{c.status}</p>
            </div>
            <IconButton aria-label="Telepon" variant="ghost">
              <Phone />
            </IconButton>
            <IconButton aria-label="Video" variant="ghost">
              <Video />
            </IconButton>
            <IconButton aria-label="Opsi" variant="ghost">
              <MoreVertical />
            </IconButton>
          </div>
          <div className="flex-1 overflow-hidden p-5">
            <ChatPanel
              className="h-full"
              messages={msgs}
              onSend={(t) =>
                setMsgs((m) => [...m, { id: Date.now(), author: "Saya", text: t, time: "baru saja", me: true }])
              }
            />
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
