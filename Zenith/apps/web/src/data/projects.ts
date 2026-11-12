import type { Project } from "@zenith/shared"

export const projects: Project[] = [
  { id: "p-01", kode: "PRJ-001", nama: "Portal Layanan Pelanggan", klienId: "c-01", status: "Berjalan", progres: 68, anggaran: 420_000_000, terpakai: 268_000_000, mulai: "2026-06-01", tenggat: "2026-12-15", tim: ["u-02", "u-04", "u-05"] },
  { id: "p-02", kode: "PRJ-002", nama: "Sistem Kasir Multi Cabang", klienId: "c-02", status: "Berjalan", progres: 45, anggaran: 185_000_000, terpakai: 92_000_000, mulai: "2026-07-15", tenggat: "2027-01-30", tim: ["u-03", "u-09"] },
  { id: "p-03", kode: "PRJ-003", nama: "Dashboard Data Kependudukan", klienId: "c-03", status: "Selesai", progres: 100, anggaran: 350_000_000, terpakai: 331_000_000, mulai: "2026-01-10", tenggat: "2026-08-31", tim: ["u-02", "u-07"] },
  { id: "p-04", kode: "PRJ-004", nama: "Aplikasi Loyalty Member", klienId: "c-04", status: "Berjalan", progres: 82, anggaran: 120_000_000, terpakai: 101_000_000, mulai: "2026-05-20", tenggat: "2026-11-20", tim: ["u-04", "u-05", "u-09"] },
  { id: "p-05", kode: "PRJ-005", nama: "Tracking Armada Real-time", klienId: "c-05", status: "Perencanaan", progres: 10, anggaran: 560_000_000, terpakai: 24_000_000, mulai: "2026-10-01", tenggat: "2027-06-30", tim: ["u-03", "u-02"] },
  { id: "p-06", kode: "PRJ-006", nama: "E-Katalog Material", klienId: "c-06", status: "Tertunda", progres: 30, anggaran: 75_000_000, terpakai: 28_000_000, mulai: "2026-04-01", tenggat: "2026-09-30", tim: ["u-05"] },
  { id: "p-07", kode: "PRJ-007", nama: "Rekam Medis Elektronik", klienId: "c-07", status: "Berjalan", progres: 54, anggaran: 640_000_000, terpakai: 330_000_000, mulai: "2026-03-01", tenggat: "2027-02-28", tim: ["u-02", "u-03", "u-07", "u-09"] },
  { id: "p-08", kode: "PRJ-008", nama: "Payment Gateway Merchant", klienId: "c-08", status: "Berjalan", progres: 37, anggaran: 290_000_000, terpakai: 98_000_000, mulai: "2026-08-10", tenggat: "2027-03-31", tim: ["u-04", "u-09"] },
  { id: "p-09", kode: "PRJ-009", nama: "ERP Perkebunan", klienId: "c-09", status: "Perencanaan", progres: 5, anggaran: 780_000_000, terpakai: 12_000_000, mulai: "2026-11-01", tenggat: "2027-10-31", tim: ["u-03"] },
  { id: "p-10", kode: "PRJ-010", nama: "Toko Online Batik", klienId: "c-10", status: "Selesai", progres: 100, anggaran: 65_000_000, terpakai: 61_000_000, mulai: "2026-03-15", tenggat: "2026-07-15", tim: ["u-05", "u-07"] },
]
