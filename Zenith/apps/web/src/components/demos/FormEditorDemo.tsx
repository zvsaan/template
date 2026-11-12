"use client"

import { useState } from "react"

import { Section } from "@/components/common/Panel"
import { MarkdownEditor, RichTextEditor } from "@/components/ui"

export function FormEditorDemo() {
  const [html, setHtml] = useState("<h2>Notulen Rapat</h2><p>Pembahasan <strong>roadmap Q4</strong> dan target rilis.</p><ul><li>Finalisasi desain</li><li>Uji coba klien</li></ul>")
  const [md, setMd] = useState("## Catatan Rilis\n\n- Halaman **Pesanan** kini mendukung filter periode\n- Perbaikan tampilan mode gelap\n")

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Rich Text" description="Tebal, miring, daftar, judul — hasilnya HTML.">
        <RichTextEditor value={html} onChange={setHtml} placeholder="Mulai menulis..." />
      </Section>
      <Section title="Markdown" description="Cocok untuk catatan teknis & dokumentasi.">
        <MarkdownEditor value={md} onChange={setMd} rows={10} />
      </Section>
    </div>
  )
}
