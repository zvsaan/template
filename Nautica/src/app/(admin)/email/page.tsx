"use client"

import { useState } from "react"
import { Archive, Inbox, Mail, Paperclip, Pencil, Reply, Send, Star, Trash2 } from "lucide-react"

import { cn } from "@/lib/cn"
import { AppShell } from "@/components/layout"
import { Avatar, Badge, Button, Card, Checkbox, IconButton, Input, Textarea } from "@/components/ui"
import { mails } from "@/data/mail"

const folders = [
  { label: "Kotak masuk", icon: Inbox, count: 12 },
  { label: "Terkirim", icon: Send },
  { label: "Berbintang", icon: Star },
  { label: "Arsip", icon: Archive },
  { label: "Sampah", icon: Trash2 },
]

export default function EmailPage() {
  const [active, setActive] = useState(1)
  const m = mails.find((x) => x.id === active)!
  return (
    <AppShell title="Email" crumbs={[{ label: "Support" }, { label: "Email" }]}>
      <div className="grid gap-6 lg:grid-cols-[220px_360px_1fr]">
        <Card padding="sm" className="h-fit">
          <Button fullWidth leftIcon={<Pencil className="size-4" />} className="mb-3">
            Tulis
          </Button>
          <ul className="flex flex-col gap-0.5">
            {folders.map((f, i) => (
              <li key={f.label}>
                <button
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    i === 0
                      ? "bg-primary-50 font-semibold text-primary-600 dark:bg-primary-500/10 dark:text-primary-300"
                      : "text-fg-2 hover:bg-surface-2",
                  )}
                >
                  <f.icon className="size-4" />
                  <span className="flex-1 text-left">{f.label}</span>
                  {f.count && <span className="text-xs">{f.count}</span>}
                </button>
              </li>
            ))}
          </ul>
        </Card>
        <Card padding="none" className="overflow-hidden">
          <div className="border-b border-line p-3">
            <Input placeholder="Cari email…" size="sm" />
          </div>
          <ul className="max-h-[600px] divide-y divide-line overflow-y-auto">
            {mails.map((x) => (
              <li key={x.id}>
                <button
                  onClick={() => setActive(x.id)}
                  className={cn(
                    "flex w-full gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-2",
                    x.id === active && "bg-primary-25 dark:bg-primary-500/10",
                  )}
                >
                  <Checkbox onClick={(e) => e.stopPropagation()} />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center justify-between gap-2 text-sm">
                      <span className={cn("truncate", x.unread && "font-bold")}>{x.from}</span>
                      <span className="shrink-0 text-xs text-fg-3">{x.time}</span>
                    </p>
                    <p className={cn("truncate text-sm", x.unread ? "font-semibold" : "text-fg-2")}>{x.subject}</p>
                    <p className="truncate text-xs text-fg-3">{x.preview}</p>
                    {x.tag && (
                      <Badge size="sm" tone="neutral" className="mt-1">
                        {x.tag}
                      </Badge>
                    )}
                  </div>
                  <Star
                    className={cn("size-4 shrink-0", x.star ? "fill-warning-500 text-warning-500" : "text-line-strong")}
                  />
                </button>
              </li>
            ))}
          </ul>
        </Card>
        <Card padding="none" className="flex flex-col">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <h3 className="font-semibold">{m.subject}</h3>
            <div className="flex gap-1">
              <IconButton aria-label="Balas" variant="ghost" size="sm">
                <Reply />
              </IconButton>
              <IconButton aria-label="Arsip" variant="ghost" size="sm">
                <Archive />
              </IconButton>
              <IconButton aria-label="Hapus" variant="ghost" size="sm">
                <Trash2 />
              </IconButton>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-4">
            <Avatar name={m.from} />
            <div>
              <p className="font-semibold">{m.from}</p>
              <p className="text-xs text-fg-3">kepada saya · {m.time}</p>
            </div>
          </div>
          <div className="flex-1 px-6 text-sm leading-relaxed text-fg-2">
            <p>{m.preview}</p>
            <p className="mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus
              ante dapibus diam.
            </p>
            <p className="mt-4">
              Salam,
              <br />
              {m.from}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs">
              <Paperclip className="size-4 text-fg-3" />
              lampiran.pdf · 1.2 MB
            </div>
          </div>
          <div className="border-t border-line p-4">
            <Textarea rows={3} placeholder="Tulis balasan…" />
            <div className="mt-2 flex justify-end gap-2">
              <Button variant="ghost" size="sm" leftIcon={<Paperclip className="size-4" />}>
                Lampiran
              </Button>
              <Button size="sm" leftIcon={<Mail className="size-4" />}>
                Kirim
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
