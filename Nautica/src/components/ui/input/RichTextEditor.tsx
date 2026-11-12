"use client"

import { useEffect, useRef, useState } from "react"
import {
  Bold,
  Code,
  Heading2,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react"

import { cn } from "@/lib/cn"
import { Field, type FieldProps } from "./Field"
import { Tooltip } from "../overlay/Tooltip"

export interface RichTextEditorProps extends Omit<FieldProps, "children" | "htmlFor"> {
  /** HTML */
  value: string
  onChange: (html: string) => void
  placeholder?: string
  minHeight?: number
  disabled?: boolean
  className?: string
}

const TOOLS: { cmd: string; icon: React.ElementType; label: string; arg?: string }[] = [
  { cmd: "bold", icon: Bold, label: "Tebal (⌘B)" },
  { cmd: "italic", icon: Italic, label: "Miring (⌘I)" },
  { cmd: "underline", icon: Underline, label: "Garis bawah (⌘U)" },
  { cmd: "strikeThrough", icon: Strikethrough, label: "Coret" },
  { cmd: "formatBlock", arg: "h2", icon: Heading2, label: "Judul" },
  { cmd: "formatBlock", arg: "blockquote", icon: Quote, label: "Kutipan" },
  { cmd: "formatBlock", arg: "pre", icon: Code, label: "Kode" },
  { cmd: "insertUnorderedList", icon: List, label: "Daftar" },
  { cmd: "insertOrderedList", icon: ListOrdered, label: "Daftar bernomor" },
  { cmd: "createLink", icon: Link2, label: "Tautan" },
]

/** Editor teks kaya ringan (tanpa dependensi): toolbar format, undo/redo, output HTML. */
export function RichTextEditor({
  value,
  onChange,
  placeholder = "Tulis sesuatu…",
  minHeight = 180,
  disabled,
  className,
  label,
  info,
  hint,
  error,
  success,
  required,
  corner,
}: RichTextEditorProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<Set<string>>(new Set())
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) ref.current.innerHTML = value
  }, [value])

  const exec = (cmd: string, arg?: string) => {
    ref.current?.focus()
    if (cmd === "createLink") {
      const url = prompt("URL tautan:")
      if (!url) return
      document.execCommand(cmd, false, url)
    } else document.execCommand(cmd, false, arg)
    sync()
  }
  const sync = () => {
    onChange(ref.current?.innerHTML ?? "")
    setActive(
      new Set(
        ["bold", "italic", "underline", "strikeThrough", "insertUnorderedList", "insertOrderedList"].filter((c) =>
          document.queryCommandState(c),
        ),
      ),
    )
  }
  const empty = !value || value === "<br>"

  return (
    <Field
      label={label}
      info={info}
      hint={hint}
      error={error}
      success={success}
      required={required}
      corner={corner}
      className={className}
    >
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-line-strong bg-surface transition-colors focus-within:border-primary-500 focus-within:ring-4 focus-within:ring-primary-500/20",
          error && "border-danger-500",
          disabled && "opacity-50",
        )}
      >
        <div className="flex flex-wrap items-center gap-0.5 border-b border-line bg-surface-2/60 px-2 py-1.5">
          {TOOLS.map((t, i) => (
            <span key={i} className="flex items-center">
              {(i === 4 || i === 7) && <span className="mx-1 h-5 w-px bg-line" />}
              <Tooltip content={t.label}>
                <button
                  type="button"
                  disabled={disabled}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => exec(t.cmd, t.arg)}
                  className={cn(
                    "inline-flex size-8 items-center justify-center rounded-lg text-fg-2 transition-colors hover:bg-surface hover:text-fg",
                    active.has(t.cmd) && "bg-primary-50 text-primary-600 dark:bg-primary-500/15",
                  )}
                >
                  <t.icon className="size-4" />
                </button>
              </Tooltip>
            </span>
          ))}
          <span className="ml-auto flex items-center gap-0.5">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => exec("undo")}
              aria-label="Undo"
              className="inline-flex size-8 items-center justify-center rounded-lg text-fg-2 hover:bg-surface hover:text-fg"
            >
              <Undo2 className="size-4" />
            </button>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => exec("redo")}
              aria-label="Redo"
              className="inline-flex size-8 items-center justify-center rounded-lg text-fg-2 hover:bg-surface hover:text-fg"
            >
              <Redo2 className="size-4" />
            </button>
          </span>
        </div>
        <div className="relative">
          {empty && <span className="pointer-events-none absolute left-4 top-3 text-sm text-fg-3">{placeholder}</span>}
          <div
            ref={ref}
            contentEditable={!disabled}
            onInput={sync}
            onKeyUp={sync}
            onMouseUp={sync}
            suppressContentEditableWarning
            style={{ minHeight }}
            className="prose-sm max-w-none px-4 py-3 text-sm outline-none [&_blockquote]:border-l-4 [&_blockquote]:border-primary-300 [&_blockquote]:pl-3 [&_blockquote]:text-fg-2 [&_h2]:text-xl [&_h2]:font-bold [&_ol]:list-decimal [&_ol]:pl-5 [&_pre]:rounded-lg [&_pre]:bg-surface-2 [&_pre]:p-3 [&_pre]:font-mono [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-primary-600 [&_a]:underline"
          />
        </div>
      </div>
    </Field>
  )
}
