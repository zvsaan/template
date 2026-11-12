# Kinara — ERP & Sales Dashboard Template

**Kinara** adalah template dashboard admin untuk aplikasi **ERP dan penjualan**, dibuat oleh **7Smarts**.
Dibangun dengan **Next.js 16**, **React 19**, **TypeScript**, dan **Tailwind CSS v4**, lengkap dengan
UI kit internal, Point of Sale, invoice, inventori, dan puluhan komponen siap pakai.

![Kinara — ERP & Sales Dashboard](./banner.png)

## Fitur Utama

- **Point of Sale** — katalog produk, keranjang, diskon, PPN, pembayaran tunai/QRIS/transfer/debit, kembalian, dan struk.
- **Penjualan** — pesanan per status, invoice (daftar, detail siap cetak, buat invoice), dan riwayat transaksi kas.
- **Produk & Inventori** — katalog dengan margin, form tambah produk, level stok, peringatan stok menipis, dan restock.
- **Pelanggan** — segmen, total belanja, dan jumlah pesanan yang dihitung otomatis.
- **Task Kanban** — papan tugas dengan drag & drop dan filter prioritas.
- **Kalender, Profil, Billing** — halaman pendukung yang umum dibutuhkan aplikasi bisnis.
- **UI Kit lengkap** — 18 halaman demo komponen, form, tabel, grafik, dan halaman Design System.
- **Dark mode & 5 warna brand** — ganti tema dan warna langsung dari header; semua komponen dan grafik ikut menyesuaikan.
- **Responsif** — nyaman dipakai di desktop, tablet, dan HP.

## Mulai

```bash
npm install
npm run dev      # http://localhost:3000
```

Perintah lain:

```bash
npm run build    # build produksi
npm run start    # jalankan hasil build
npm run lint
```

## Struktur Folder

```
src/
├── app/
│   ├── (admin)/                 # halaman dengan sidebar + header
│   │   ├── page.tsx             # Dashboard
│   │   ├── (erp)/               # POS, pesanan, invoice, transaksi, produk, inventori, pelanggan, billing, kanban
│   │   ├── (others-pages)/      # kalender, profil, form, tabel, grafik, design system
│   │   └── (ui-elements)/       # halaman demo komponen UI
│   ├── (full-width-pages)/      # tanpa sidebar: autentikasi & error
│   └── globals.css              # design token & utilitas
├── components/
│   ├── ui/                      # UI kit (button, input, table, modal, chart, ...)
│   ├── common/                  # komponen bersama (MetricCard, HeroBanner, ComponentCard, ...)
│   └── pos/ sales/ invoice/ products/ kanban/ dashboard/ ...
├── config/                      # site.ts (identitas) & navigation.tsx (menu)
├── context/                     # tema, palet warna, sidebar
├── data/                        # data dummy — ganti dengan API/database
└── lib/                         # format angka/tanggal, warna status
```

## Kustomisasi

| Yang diubah | Lokasi |
| --- | --- |
| Nama, tagline, user contoh | `src/config/site.ts` |
| Menu sidebar | `src/config/navigation.tsx` |
| Preset warna brand | `src/context/ThemeContext.tsx` |
| Design token (warna, surface, teks) | `src/app/globals.css` |
| Data | `src/data/*.ts` |

Data dummy saling terhubung: pesanan merujuk pelanggan dan produk, sehingga total invoice, transaksi,
belanja pelanggan, dan angka dashboard selalu konsisten. Saat menghubungkan ke backend, cukup ganti isi
`src/data/` dengan bentuk data yang sama.

## Menambah Halaman

1. Buat `src/app/(admin)/(others-pages)/nama-halaman/page.tsx` (salin dari halaman `blank`).
2. Daftarkan di `src/config/navigation.tsx` agar muncul di sidebar dan pencarian header.

---

© 2026 **7Smarts**. Kinara Admin Template.
