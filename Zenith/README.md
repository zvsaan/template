# Zenith — Admin Dashboard Template

**Zenith** adalah template dashboard admin yang berfokus pada **produktivitas**, dibuat oleh **7Smarts**.
Sidebar navy glossy, tabel serba lengkap, dan pintasan papan ketik di setiap halaman — siap dipakai untuk
proyek apa pun. Monorepo **Next.js 16 + NestJS 11**, React 19, TypeScript, dan Tailwind CSS v4.

![Zenith — Admin Dashboard](./banner.png)

## Fitur Utama

- **Serba pintasan** — `Ctrl+N` tambah data, `/` lompat ke kotak cari, `⌘K` palet perintah, `Ctrl+S` simpan,
  dan form yang bisa diisi penuh dengan Enter (pindah isian, simpan di isian terakhir).
- **Tabel lengkap** — cari, urutkan, sembunyikan kolom, filter periode, pilih baris + aksi massal,
  baris yang bisa dibuka untuk rincian, dan pagination.
- **Menu berbasis izin** — sidebar disaring dari izin peran; dua mode (Operasional & Pengaturan),
  tab halaman, menu atas/samping, dan bilah bawah di ponsel.
- **Dark mode**, desain responsif, dan kop invoice siap cetak.
- **Siap backend** — semua halaman membaca data lewat `services/`; tinggal ganti dengan panggilan ke API NestJS.

## Halaman

| Grup | Halaman |
| --- | --- |
| Dashboard | Default, Analytics |
| Aplikasi | Proyek, Klien, Pesanan (+ Invoice, Tambah Pesanan), Kalender, Chat |
| Halaman | Profil, Harga, Halaman Kosong |
| Autentikasi | Masuk, Lupa Password, Reset Password, OTP, Lock Screen |
| Error | 403, 404, 500, Maintenance, Offline |
| Form | Layout, Input Dasar, Input Lanjutan, Validasi, Editor |
| Tabel | Tabel Dasar, Data Table |
| UI Elements | Alerts, Buttons, Cards, Modals, Tabs, Typography, Skeleton, Notifikasi, Ikon |
| Grafik | Area, Garis, Batang, Kombinasi, Donut, Progres |
| Pengaturan | Umum, Pengguna, Hak Akses, Keamanan |

## Mulai

```bash
npm install
npm run dev          # web  → http://localhost:3000
npm run dev:api      # api  → http://localhost:4000/api/health
npm run dev:all      # keduanya sekaligus
```

Perintah lain: `npm run build:all` · `npm run typecheck` · `npm run lint`

Salin `.env.example` menjadi `.env` bila perlu mengubah port atau alamat API.

## Struktur

```
zenith/
├── apps/
│   ├── web/                    # Next.js — seluruh halaman template
│   │   └── src/
│   │       ├── app/(app)/      # halaman dengan sidebar + header
│   │       ├── app/…           # login, auth, error (tanpa sidebar)
│   │       ├── components/
│   │       │   ├── ui/         # UI kit (tabel, form, modal, grafik, …)
│   │       │   ├── layout/     # sidebar, header, palet perintah, bilah bawah
│   │       │   ├── common/     # kepala halaman, kartu statistik, panel
│   │       │   └── …           # komponen per fitur (orders, projects, settings, demos)
│   │       ├── data/           # data dummy
│   │       ├── services/       # lapisan data — satu-satunya pintu ke data/
│   │       ├── hooks/  lib/
│   └── api/                    # NestJS — kerangka siap dikembangkan
│       └── src/
│           ├── common/         # format respons, filter error, pagination
│           ├── health/         # GET /api/health
│           └── modules/clients # contoh modul lengkap (controller, service, DTO)
└── packages/
    └── shared/                 # tipe & konstanta bersama web dan api
```

## Kustomisasi

| Yang diubah | Lokasi |
| --- | --- |
| Nama, tagline, perusahaan, pengguna demo | `apps/web/src/lib/app-config.ts` |
| Menu sidebar, izin, tab halaman | `apps/web/src/lib/nav-config.ts` |
| Warna & token desain | `apps/web/src/app/globals.css` |
| Bentuk data (web & api) | `packages/shared/src/index.ts` |
| Data dummy | `apps/web/src/data/*.ts` |

## Menghubungkan ke Backend

1. Buat modul di `apps/api/src/modules/` (salin pola `clients/`), daftarkan di `app.module.ts`.
2. Ganti isi fungsi di `apps/web/src/services/` dengan `fetch` ke API tersebut —
   halaman tidak perlu diubah karena bentuk datanya sama (`packages/shared`).
3. Database & auth dipasang per proyek (mis. Prisma + JWT) sesuai kebutuhan.

## Menambah Halaman

1. Salin `apps/web/src/app/(app)/kosong` ke alamat baru.
2. Daftarkan di `apps/web/src/lib/nav-config.ts` — sidebar, palet perintah, dan pencarian ikut otomatis.

---

© 2026 **7Smarts**. Zenith Admin Template.
