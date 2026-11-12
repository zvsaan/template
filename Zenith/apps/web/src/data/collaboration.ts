import type { AppNotification, CalendarEvent, ChatThread } from "@zenith/shared"

/** "Hari ini" versi demo. Ditetapkan supaya angka & tanggal sama di server dan browser. */
export const DEMO_TODAY = "2026-10-27"

export const events: CalendarEvent[] = [
  { id: "e-01", judul: "Kickoff Tracking Armada", tanggal: "2026-10-02", jam: "09:00", tone: "primary" },
  { id: "e-02", judul: "Demo Loyalty Member", tanggal: "2026-10-08", jam: "14:00", tone: "success" },
  { id: "e-03", judul: "Review sprint", tanggal: "2026-10-14", jam: "10:00", tone: "warning" },
  { id: "e-04", judul: "Tenggat laporan Q3", tanggal: "2026-10-20", tone: "danger" },
  { id: "e-05", judul: "Meeting PT Sinar Teknologi", tanggal: "2026-10-27", jam: "13:30", tone: "primary" },
  { id: "e-06", judul: "Pelatihan pengguna RSUD", tanggal: "2026-10-27", jam: "15:00", tone: "success" },
  { id: "e-07", judul: "Go-live Loyalty Member", tanggal: "2026-11-20", tone: "danger" },
  { id: "e-08", judul: "Retrospektif bulanan", tanggal: "2026-10-30", jam: "16:00", tone: "warning" },
]

export const chatThreads: ChatThread[] = [
  {
    id: "t-01",
    userId: "u-02",
    belumDibaca: 2,
    pesan: [
      { id: "m-1", dari: "Ayu Lestari", teks: "Pagi! Progres Portal Layanan sudah sampai mana?", jam: "08:41" },
      { id: "m-2", dari: "Saya", teks: "Sudah 68%, modul tiket tinggal integrasi notifikasi.", jam: "08:45", saya: true },
      { id: "m-3", dari: "Ayu Lestari", teks: "Mantap. Nanti siang kita review bareng ya.", jam: "08:47" },
      { id: "m-4", dari: "Ayu Lestari", teks: "Sekalian bawa draft timeline Desember.", jam: "08:48" },
    ],
  },
  {
    id: "t-02",
    userId: "u-04",
    belumDibaca: 0,
    pesan: [
      { id: "m-5", dari: "Citra Dewi", teks: "SO-2610-018 sudah aku input, tolong dicek.", jam: "Kemarin" },
      { id: "m-6", dari: "Saya", teks: "Siap, sudah aku approve.", jam: "Kemarin", saya: true },
    ],
  },
  {
    id: "t-03",
    userId: "u-03",
    belumDibaca: 1,
    pesan: [{ id: "m-7", dari: "Bima Sakti", teks: "Klien Payfast minta jadwal demo minggu depan.", jam: "Senin" }],
  },
  {
    id: "t-04",
    userId: "u-07",
    belumDibaca: 0,
    pesan: [{ id: "m-8", dari: "Gita Savitri", teks: "Terima kasih atas aksesnya 🙏", jam: "Jumat" }],
  },
]

export const notifications: AppNotification[] = [
  { id: "n-1", judul: "Pesanan baru", isi: "SO-2610-018 dari PT Sinar Teknologi menunggu diproses.", waktu: "5 menit lalu", jenis: "info" },
  { id: "n-2", judul: "Pembayaran diterima", isi: "SO-2610-015 telah dilunasi PT Nusantara Logistik.", waktu: "1 jam lalu", jenis: "success" },
  { id: "n-3", judul: "Invoice jatuh tempo", isi: "SO-2610-010 (EduKita) lewat jatuh tempo kemarin.", waktu: "3 jam lalu", jenis: "warning" },
  { id: "n-4", judul: "Proyek tertunda", isi: "E-Katalog Material melewati tenggat.", waktu: "Kemarin", jenis: "danger", dibaca: true },
  { id: "n-5", judul: "Anggota baru", isi: "Fajar Nugraha diundang sebagai Sales.", waktu: "2 hari lalu", jenis: "info", dibaca: true },
]

export const plans = [
  { id: "starter", nama: "Starter", bulanan: 0, tahunan: 0, deskripsi: "Untuk mencoba dan proyek pribadi.", fitur: ["1 workspace", "3 pengguna", "Dashboard dasar", "Dukungan komunitas"] },
  { id: "pro", nama: "Pro", bulanan: 299_000, tahunan: 2_990_000, deskripsi: "Untuk tim yang sedang bertumbuh.", fitur: ["5 workspace", "25 pengguna", "Semua modul", "Ekspor Excel & PDF", "Dukungan email"], populer: true },
  { id: "enterprise", nama: "Enterprise", bulanan: 999_000, tahunan: 9_990_000, deskripsi: "Untuk organisasi dengan kebutuhan khusus.", fitur: ["Workspace tanpa batas", "Pengguna tanpa batas", "SSO & audit log", "SLA 99,9%", "Manajer akun khusus"] },
]
