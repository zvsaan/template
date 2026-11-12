# Sevensmart Template Collection

Katalog template berbasis React + Vite.

## Menjalankan

```sh
npm install
npm run dev
```

Build untuk deployment: `npm run build`. Upload isi folder `dist` ke hosting static, atau gunakan perintah build yang sama di Vercel/Netlify dengan output directory `dist`.

## Mengisi template

Edit `src/data/templates.json`. Isi `livePreview` dan `github` dengan URL lengkap berawalan `https://`. Tombol otomatis aktif setelah URL diisi. Link kosong ditampilkan nonaktif supaya tidak mengarah ke halaman yang salah.

Banner disimpan di `public/images` dalam format WebP (lebar 1600px), dibuat dari `banner.png` masing-masing folder template. Mengubah banner sumber tidak otomatis mengubah salinan di Home; salin ulang file bila diperlukan.

Untuk menambah template, taruh gambar di `public/images`, lalu tambah objek JSON:

```json
{
  "id": "template-baru",
  "name": "Template Baru",
  "category": "Dashboard",
  "tagline": "Satu kalimat pendek.",
  "description": "Deskripsi singkat template.",
  "image": "/images/template-baru.webp",
  "livePreview": "https://example.com",
  "github": "https://github.com/username/repository",
  "tags": ["Next.js", "Tailwind"],
  "pages": 20,
  "accent": "#3b6cff"
}
```

`accent` menentukan warna titik, tagline, sorot kursor, dan tombol di bagian showcase template itu. `pages` ikut dijumlahkan ke statistik "halaman jadi". Kategori untuk filter terbentuk otomatis dari JSON.

## Tampilan

Gaya simpel ala galeri komponen (shadcn/ui): kartu ringkas, tipografi normal, animasi halus.

- Mode terang/gelap (tombol di kanan atas, mengikuti sistem saat pertama dibuka).
- Filter kategori dan pencarian (tekan `/` untuk fokus ke kotak cari).
- Klik screenshot untuk preview besar: panah kiri/kanan untuk berpindah, Escape untuk menutup.
- Animasi halus: intro muncul berurutan dengan efek blur, latar tab bergeser ke kategori aktif, kartu muncul saat di-scroll lalu terangkat saat disorot dengan sorot cahaya warna aksen yang mengikuti kursor, ikon tema berputar saat diganti.
- Pengaturan sistem *reduce motion* dihormati.
