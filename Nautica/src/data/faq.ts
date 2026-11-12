export type FaqCategory = "umum" | "billing" | "keamanan" | "teknis"

export const faqs: { cat: FaqCategory; q: string; a: string }[] = [
  {
    cat: "umum",
    q: "Apa itu Nautica?",
    a: "Starter kit dashboard Next.js 16 + Tailwind v4 dengan 50+ komponen siap pakai, dark mode, dan halaman contoh.",
  },
  {
    cat: "umum",
    q: "Bisa dipakai untuk proyek komersial?",
    a: "Ya. Lisensi mengizinkan pemakaian di proyek klien tanpa batas jumlah.",
  },
  {
    cat: "umum",
    q: "Bagaimana mengganti warna brand?",
    a: "Ubah token --color-primary-* dan --color-accent-* di src/app/globals.css. Semua komponen mengikuti otomatis.",
  },
  { cat: "billing", q: "Metode pembayaran apa yang didukung?", a: "Kartu kredit/debit, transfer bank, dan e-wallet." },
  { cat: "billing", q: "Apakah ada refund?", a: "Ada garansi 14 hari uang kembali tanpa syarat." },
  {
    cat: "keamanan",
    q: "Apakah data saya aman?",
    a: "Kit ini hanya frontend; data tetap di infrastruktur kamu sendiri.",
  },
  {
    cat: "keamanan",
    q: "Mendukung autentikasi dua faktor?",
    a: "Halaman auth sudah disiapkan; integrasikan dengan provider pilihanmu.",
  },
  { cat: "teknis", q: "Versi Node minimal?", a: "Node 20 ke atas." },
  {
    cat: "teknis",
    q: "Bagaimana menambah komponen baru?",
    a: "Buat folder di src/components/ui/<nama>, ekspor lewat index.ts, lalu tambah demo di src/app/(admin)/ui/[slug]/demos.tsx.",
  },
]
