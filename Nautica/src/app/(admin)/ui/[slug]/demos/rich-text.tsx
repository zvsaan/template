"use client"

import { useState } from "react"
import { CodeBlock, ComponentCard, RichTextEditor } from "@/components/ui"

export default function RichTexts() {
  const [html, setHtml] = useState(
    "<p>Halo! Ini <b>editor teks kaya</b> tanpa dependensi.</p><ul><li>Tebal, miring, garis bawah</li><li>Judul, kutipan, kode</li><li>Daftar &amp; tautan</li></ul>",
  )
  return (
    <ComponentCard
      title="RichTextEditor"
      description="Toolbar format, undo/redo, output HTML. Cmd+B / Cmd+I / Cmd+U bekerja."
      code={`<RichTextEditor label="Konten" value={html} onChange={setHtml} />`}
    >
      <RichTextEditor label="Konten" value={html} onChange={setHtml} />
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-fg-3">Output HTML</p>
      <CodeBlock code={html} language="html" className="mt-1" />
    </ComponentCard>
  )
}
