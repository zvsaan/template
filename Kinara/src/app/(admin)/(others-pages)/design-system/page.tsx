import type { Metadata } from "next";
import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";

export const metadata: Metadata = { title: "Design System" };

/** Swatch membaca CSS variable langsung, jadi selalu sesuai palet & mode tema yang aktif. */
function TokenSwatch({ token, desc }: { token: string; desc: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-(--border-light) py-2.5 last:border-0">
      <div className="h-9 w-9 shrink-0 rounded-lg border border-(--border-default)" style={{ background: `var(${token})` }} />
      <div className="min-w-0">
        <p className="font-mono text-xs text-(--text-heading)">{token}</p>
        <p className="text-xs text-(--text-caption)">{desc}</p>
      </div>
    </div>
  );
}

const brandTokens = [
  { token: "--color-primary", desc: "Brand utama — CTA, tombol, link, state aktif" },
  { token: "--color-primary-hover", desc: "Hover state primary" },
  { token: "--color-primary-light", desc: "Background ringan primary" },
  { token: "--color-secondary", desc: "Aksi sekunder" },
  { token: "--color-accent", desc: "Aksen — gradien, highlight" },
  { token: "--color-accent-light", desc: "Background ringan accent" },
  { token: "--color-emerald", desc: "Sukses, konfirmasi" },
  { token: "--color-emerald-light", desc: "Background ringan emerald" },
  { token: "--color-disabled", desc: "Border / ikon disabled" },
];

const surfaceTokens = [
  { token: "--surface-bg", desc: "Background halaman" },
  { token: "--surface-card", desc: "Background kartu" },
  { token: "--surface-muted", desc: "Background muted / input" },
  { token: "--text-heading", desc: "Teks judul" },
  { token: "--text-body", desc: "Teks isi" },
  { token: "--text-caption", desc: "Teks keterangan" },
  { token: "--text-muted", desc: "Placeholder" },
  { token: "--border-default", desc: "Border default" },
  { token: "--border-strong", desc: "Border tegas" },
];

const status = [
  { nama: "Success", kelas: ["bg-emerald-50", "bg-emerald-500", "bg-emerald-700"] },
  { nama: "Error", kelas: ["bg-red-50", "bg-red-500", "bg-red-700"] },
  { nama: "Warning", kelas: ["bg-amber-50", "bg-amber-500", "bg-amber-700"] },
  { nama: "Info", kelas: ["bg-sky-50", "bg-sky-500", "bg-sky-700"] },
];

const tipografi = [
  { kelas: "text-title-md font-bold", label: "Title MD — 36px" },
  { kelas: "text-title-sm font-semibold", label: "Title SM — 30px" },
  { kelas: "text-theme-xl font-medium", label: "Theme XL — 20px" },
  { kelas: "text-base font-medium", label: "Base — 16px" },
  { kelas: "text-theme-sm", label: "Theme SM — 14px (body)" },
  { kelas: "text-theme-xs", label: "Theme XS — 12px (caption)" },
];

const radius = ["rounded-lg", "rounded-xl", "rounded-2xl", "rounded-3xl", "rounded-full"];
const shadows = ["shadow-theme-xs", "shadow-theme-sm", "shadow-theme-md", "shadow-theme-lg", "shadow-theme-xl"];

export default function DesignSystemPage() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Design System" />
      <div className="space-y-6">
        <div className="rounded-2xl border border-(--border-default) bg-(--surface-card) p-6">
          <h1 className="text-xl font-bold text-(--text-heading)">Design Tokens</h1>
          <p className="mt-1.5 max-w-2xl text-sm text-(--text-caption)">
            Semua warna komponen berasal dari CSS variable di <code className="font-mono">src/app/globals.css</code>. Warna
            brand bisa diganti lewat ikon palet di header atau preset di <code className="font-mono">ThemeContext</code>,
            dan seluruh halaman ikut berubah — termasuk swatch di bawah ini.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <ComponentCard title="Brand" desc="Panggil dengan bg-(--token) / text-(--token)">
            <div>
              {brandTokens.map((t) => (
                <TokenSwatch key={t.token} {...t} />
              ))}
            </div>
          </ComponentCard>
          <ComponentCard title="Surface, Teks & Border" desc="Otomatis berganti di dark mode">
            <div>
              {surfaceTokens.map((t) => (
                <TokenSwatch key={t.token} {...t} />
              ))}
            </div>
          </ComponentCard>
        </div>

        <ComponentCard title="Warna Status">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {status.map((s) => (
              <div key={s.nama}>
                <p className="mb-2 text-xs font-semibold text-(--text-body)">{s.nama}</p>
                <div className="flex gap-2">
                  {s.kelas.map((k) => (
                    <div key={k} className={`h-10 w-10 rounded-lg border border-(--border-default) ${k}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ComponentCard>

        <ComponentCard title="Tipografi" desc="Font Outfit">
          <div className="space-y-3">
            {tipografi.map((t) => (
              <p key={t.label} className={`${t.kelas} text-(--text-heading)`}>
                {t.label}
              </p>
            ))}
          </div>
        </ComponentCard>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <ComponentCard title="Border Radius">
            <div className="flex flex-wrap items-center gap-6">
              {radius.map((r) => (
                <div key={r} className="flex flex-col items-center gap-2">
                  <div className={`h-14 w-14 border-2 border-(--color-primary) bg-(--color-primary-light) ${r}`} />
                  <span className="font-mono text-[10px] text-(--text-caption)">{r.replace("rounded-", "")}</span>
                </div>
              ))}
            </div>
          </ComponentCard>
          <ComponentCard title="Shadow">
            <div className="flex flex-wrap gap-6">
              {shadows.map((s) => (
                <div key={s} className="flex flex-col items-center gap-2">
                  <div className={`h-16 w-16 rounded-xl border border-(--border-light) bg-(--surface-card) ${s}`} />
                  <span className="font-mono text-[10px] text-(--text-caption)">{s.replace("shadow-", "")}</span>
                </div>
              ))}
            </div>
          </ComponentCard>
        </div>
      </div>
    </div>
  );
}
