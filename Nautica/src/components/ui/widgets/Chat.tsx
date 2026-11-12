"use client"

import { useState, type ReactNode } from "react"
import { Paperclip, SendHorizontal, Smile } from "lucide-react"

import { cn } from "@/lib/cn"
import { Avatar } from "../avatar"

export interface ChatMessage {
  id: string | number
  author: string
  avatar?: string
  text: ReactNode
  time: string
  /** `true` = pesan milik user sendiri (kanan, berwarna). */
  me?: boolean
}

export function ChatBubble({ m }: { m: ChatMessage }) {
  return (
    <div className={cn("flex items-end gap-2.5", m.me && "flex-row-reverse")}>
      {!m.me && <Avatar name={m.author} src={m.avatar} size="sm" />}
      <div className={cn("max-w-[78%]", m.me && "text-right")}>
        <div
          className={cn(
            "inline-block rounded-2xl px-4 py-2.5 text-sm",
            m.me ? "bg-primary-500 text-white rounded-br-md" : "bg-surface-2 text-fg rounded-bl-md",
          )}
        >
          {m.text}
        </div>
        <p className="mt-1 text-[11px] text-fg-3">{m.time}</p>
      </div>
    </div>
  )
}

export interface ChatPanelProps {
  messages: ChatMessage[]
  onSend?: (text: string) => void
  placeholder?: string
  className?: string
}

/** Panel chat tim seperti di referensi "Team Chat". */
export function ChatPanel({ messages, onSend, placeholder = "Tulis pesan…", className }: ChatPanelProps) {
  const [text, setText] = useState("")
  const submit = () => {
    if (!text.trim()) return
    onSend?.(text.trim())
    setText("")
  }
  return (
    <div className={cn("flex h-full flex-col", className)}>
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto pr-1">
        {messages.map((m) => (
          <ChatBubble key={m.id} m={m} />
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-full border border-line-strong bg-surface pl-4 pr-1.5 py-1.5">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-fg-3"
        />
        <button aria-label="Lampiran" className="rounded-full p-2 text-fg-3 hover:text-fg">
          <Paperclip className="size-4" />
        </button>
        <button aria-label="Emoji" className="rounded-full p-2 text-fg-3 hover:text-fg">
          <Smile className="size-4" />
        </button>
        <button
          aria-label="Kirim"
          onClick={submit}
          className="inline-flex size-9 items-center justify-center rounded-full bg-primary-500 text-white hover:bg-primary-600"
        >
          <SendHorizontal className="size-4" />
        </button>
      </div>
    </div>
  )
}
