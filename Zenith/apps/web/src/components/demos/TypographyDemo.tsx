import { Section } from "@/components/common/Panel"

export function TypographyDemo() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Section title="Judul" description="Font Plus Jakarta Sans">
        <div className="space-y-3 text-slate-900 dark:text-fg">
          <p className="text-4xl font-black tracking-tight">Judul 1 — 36px</p>
          <p className="text-3xl font-extrabold tracking-tight">Judul 2 — 30px</p>
          <p className="text-2xl font-bold">Judul 3 — 24px</p>
          <p className="text-xl font-bold">Judul 4 — 20px</p>
          <p className="text-lg font-semibold">Judul 5 — 18px</p>
        </div>
      </Section>
      <Section title="Teks">
        <div className="space-y-3 text-sm text-slate-600 dark:text-fg-secondary">
          <p className="text-base">Paragraf utama 16px untuk konten yang dibaca panjang.</p>
          <p>Teks standar 14px untuk isi tabel, form, dan kartu.</p>
          <p className="text-xs text-slate-500">Keterangan 12px untuk informasi pendukung.</p>
          <p>
            Elemen inline: <strong>tebal</strong>, <em>miring</em>, <u>garis bawah</u>, <a className="font-semibold text-blue-700 hover:underline dark:text-blue-400" href="#">tautan</a>,{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">kode</code>, <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-xs dark:border-line">Ctrl+K</kbd>
          </p>
          <blockquote className="border-l-4 border-blue-600 pl-4 italic">“Kesederhanaan adalah kecanggihan tertinggi.”</blockquote>
        </div>
      </Section>
    </div>
  )
}
