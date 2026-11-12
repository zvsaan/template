# Nautica — Admin Dashboard Template

**Nautica** adalah template dashboard admin bergaya **modern & premium**, dibuat oleh **7Smarts**.
Ciri khasnya: sidebar navy gelap yang melayang dengan sudut bulat besar, primary biru elektrik `#3B6CFF`
bergradien ke indigo, kartu putih tanpa border dengan bayangan biru halus, dan font Manrope.
Dibangun dengan **Next.js 16**, **React 19**, **TypeScript**, dan **Tailwind CSS v4**.

![Nautica — Admin Dashboard](./banner.png)

## Fitur Utama

- **Dashboard** — Ecommerce & Analytics, kartu statistik, target bulanan (gauge), dan grafik interaktif (Recharts).
- **Aplikasi** — Kalender, Kanban (drag & drop), Invoice siap cetak, Profil, Chat, Email, Notifikasi, Pengaturan (5 tab, validasi zod), FAQ.
- **Form & Tabel** — elemen form lengkap, layout form, tabel dasar, dan Data Table (cari, filter, sort, pilih baris, pagination, export CSV).
- **Grafik** — line, bar, donut & gauge, radar & heatmap.
- **28 halaman UI Elements** — setiap demo punya tombol **Kode** (cuplikan + salin) dan **Props** (tabel dokumentasi).
- **Halaman pendukung** — Halaman Kosong, Harga, 404, Maintenance, Coming Soon, Masuk, Daftar, Lupa Password.
- **Command palette (⌘K), dark mode tanpa flash**, sidebar yang bisa diciutkan dengan flyout submenu, dan aksesibilitas keyboard.

## Mulai

```bash
npm install
npm run dev        # http://localhost:3000
```

Perintah lain: `npm run build` · `npm run start` · `npm run lint` · `npm run format` (Prettier)

## Data Dummy

Semua data contoh ada di `src/data/*.ts` — halaman tidak menyimpan data sendiri, cukup meng-import dari sana.
Saat menghubungkan ke backend, ganti isi file tersebut (atau ganti import-nya dengan pemanggilan API) dengan bentuk data yang sama.

## Ganti Nama & Brand

- **Nama aplikasi** — `APP` di `src/lib/nav-config.ts` (dipakai sidebar & halaman autentikasi), judul tab di `src/app/layout.tsx`.
- **Favicon** — `src/app/icon.svg`.
- **Warna brand** — ubah `--color-primary-*` dan `--color-accent-*` di `src/app/globals.css`.

## Struktur

```
src/
├─ app/                    # halaman (App Router)
│  ├─ globals.css          # SEMUA design token ada di sini (@theme)
│  ├─ layout.tsx           # font Manrope, ThemeProvider, ToastProvider, metadata
│  ├─ (admin)/              # ROUTE GROUP: layout.tsx = sidebar+topbar PERSISTEN (tidak di-mount ulang saat navigasi)
│  │  ├─ dashboard/, calendar/, profile/, chat/, email/, forms/, tables/, pages/{blank,pricing}
│  │  ├─ charts/[slug]/     # line | bar | donut
│  │  ├─ ui/[slug]/         # page.tsx + demos.tsx (registry next/dynamic) + demos/<slug>.tsx (satu modul per elemen, lazy)
│  │  ├─ settings/, kanban/, invoice/, faq/, notifications/
│  │  └─ loading.tsx, error.tsx   # skeleton & error boundary di dalam shell
│  ├─ icon.svg             # favicon "N"
│  ├─ auth/, pages/{404,maintenance,coming-soon}   # di LUAR (admin): tanpa sidebar
├─ components/
│  ├─ layout/              # AdminShell (kerangka persisten + ⌘K), AppShell (header halaman), Sidebar (flyout saat ciut), Topbar, CommandPalette, AuthLayout
│  ├─ providers/           # ThemeProvider (dark mode, tanpa flash)
│  └─ ui/                  # UI kit — satu folder per komponen + index.ts
│     ├─ button/           Button, IconButton, ButtonGroup
│     ├─ badge/            Badge (9 tone × 4 varian, dot/pulse/ikon/hapus), CountBadge
│     ├─ avatar/           Avatar, AvatarGroup
│     ├─ card/             Card, CardHeader, StatCard
│     ├─ input/            Field (label+info tooltip+hint/error/success+corner), Input (prefix/suffix/clearable/password/addon),
│     │                    Textarea, Select, Combobox (cari, grup, creatable), MultiSelect (chip), TagInput, NumberInput (stepper),
│     │                    CurrencyInput (Rp), PhoneInput (kode negara), Checkbox, Radio/RadioGroup, Switch, Slider,
│     │                    FileUpload (validasi, preview, progres), DatePicker, DateRangePicker (preset), TimePicker,
│     │                    OtpInput, ColorPicker, RichTextEditor (tanpa dependensi)
│     ├─ tabs/             Tabs (pill/underline/segmented/boxed, ikon, count, fullWidth)
│     ├─ progress/         Progress (striped/indeterminate/inside), ProgressRing, StackedProgress
│     ├─ alert/            Alert
│     ├─ toast/            ToastProvider, useToast (success/error/warning/info, action, durasi, posisi)
│     ├─ feedback/         Spinner, Skeleton, EmptyState
│     ├─ table/            Table primitives, DataTable (cari, sort, kolom, kepadatan, CSV, pilih, expandable, aksi, pagination,
│     │                    loading skeleton, empty state, server mode), Pagination (default/outline/simple)
│     ├─ overlay/          Modal, ConfirmDialog, Drawer, Dropdown (cari, seksi, checkbox, shortcut, keyboard), Tooltip, Popover
│     ├─ navigation/       Breadcrumb
│     ├─ widgets/          MiniCalendar (range, min/max), ChatPanel, TaskList, Timeline, KanbanBoard (drag & drop)
│     ├─ charts/           AreaChartCard, LineChartCard, BarChartCard, DonutChart, ChartLegend, Gauge, RadialBar, RadarChartCard, Heatmap
│     ├─ accordion/ carousel/ rating/ stepper/ notification/
│     └─ misc/             Divider, Kbd, CopyButton, CodeBlock, PropsTable, ComponentCard (Kode + Props), DemoRow
├─ data/                   # SEMUA data dummy (people, sales, analytics, chat, mail, faq, invoice, kanban, …)
└─ lib/
   ├─ cn.ts                # clsx + tailwind-merge
   ├─ date.ts              # nama bulan/hari & helper tanggal
   ├─ format.ts            # formatRupiah
   ├─ use-form.ts          # hook form ringan berbasis zod (values, errors, field(), handleSubmit)
   ├─ use-focus-trap.ts    # kunci fokus keyboard untuk Modal/Drawer/⌘K
   └─ nav-config.ts        # menu sidebar & nama app (`APP`)
```

## Cara pakai

```tsx
import { Button, Card, Badge } from "@/components/ui"
import { AreaChartCard } from "@/components/ui/charts"
import { AppShell } from "@/components/layout"

export default function Page() {
  return (
    <AppShell title="Judul" subtitle="Sub judul">
      <Card>
        <Badge tone="mint" dot>
          Aktif
        </Badge>
        <Button variant="accent" size="lg" shape="pill">
          Simpan
        </Button>
      </Card>
    </AppShell>
  )
}
```

## Validasi form

```tsx
const schema = z.object({ email: z.string().email("Email tidak valid") })
const f = useForm({ schema, initial: { email: "" }, onSubmit: async (v) => save(v) })
<form onSubmit={f.handleSubmit}><Input label="Email" {...f.field("email")} /><Button isLoading={f.submitting}>Simpan</Button></form>
```

## Skrip

`npm run dev` · `npm run build` · `npm run lint` (ESLint flat config, aturan React Compiler diturunkan ke warning)

## Skala tipografi

| Peran               | Class                                                                          | Contoh                         |
| ------------------- | ------------------------------------------------------------------------------ | ------------------------------ |
| Judul halaman       | `text-2xl lg:text-[28px] font-extrabold`                                       | AppShell title                 |
| Judul kartu / seksi | `text-base font-semibold`                                                      | CardHeader, ComponentCard      |
| Teks UI & body      | `text-sm` (+`font-medium/semibold` bila interaktif)                            | tabel, menu, tombol, accordion |
| Label form          | `text-sm font-semibold`; hint/error `text-xs`                                  | Field                          |
| Meta / caption      | `text-xs`; micro `text-[11px]`; eyebrow `text-[10px] uppercase tracking-wider` | waktu, kategori, header tabel  |
| Angka besar         | `text-3xl font-extrabold`                                                      | StatCard                       |

Aturan: **setiap elemen teks di komponen wajib punya class ukuran** — jangan mengandalkan default 16px browser.

## Aturan kit

1. **Varian = union type + map class.** Contoh `Button`: `variant` (primary | accent | soft | outline | ghost | danger | success | dark), `size` (xs–xl), `shape` (pill | rounded | square). Tambah varian dengan menambah key di map — jangan bikin komponen baru.
2. **Warna semantik, bukan hardcode.** Pakai `bg-surface`, `bg-surface-2`, `text-fg`, `text-fg-2`, `text-fg-3`, `border-line` — otomatis benar di light & dark. Hindari `bg-white` / `text-gray-*`.
3. **Tone status konsisten:** `success`, `warning`, `danger`, `info`, `accent` (oranye) — nama sama di Badge, Alert, Progress, StatCard, Timeline.
4. **Bentuk:** kontrol default `pill`; kartu `rounded-[var(--radius-card)]` (22px) tanpa border; sidebar/modal/drawer `rounded-[var(--radius-panel)]` (28px). Gradien brand via utility `bg-brand-gradient`.
5. Kedalaman lewat `shadow-soft` (kartu), `shadow-card` (hover), `shadow-pop` (overlay).
6. Ganti brand? Cukup ubah `--color-primary-*` dan `--color-accent-*` di `globals.css`.
7. **Halaman baru yang butuh sidebar → taruh di `src/app/(admin)/`** dan bungkus dengan `<AppShell title crumbs>`. Halaman tanpa sidebar (auth, error) → di luar grup.
8. **Aksesibilitas:** Modal/Drawer/⌘K mengunci fokus (Tab berputar), Tabs bisa dinavigasi ←→, Dropdown/Combobox ↑↓ Enter, semua ikon-tombol wajib `aria-label`.
9. **Elemen katalog baru:** buat `src/app/(admin)/ui/[slug]/demos/<slug>.tsx` (export default komponen demo), daftarkan di `demos.tsx` dan `nav-config.ts`.

---

© 2026 **7Smarts**. Nautica Admin Template.
