/** Tugas dummy untuk papan Kanban. */

export type StatusTugas = "todo" | "progress" | "review" | "done";
export type PrioritasTugas = "Tinggi" | "Sedang" | "Rendah";

export type Tugas = {
  id: string;
  judul: string;
  deskripsi: string;
  status: StatusTugas;
  prioritas: PrioritasTugas;
  label: string;
  tenggat: string;
  progres: number;
  komentar: number;
  anggota: string[];
};

export const kolomTugas: { id: StatusTugas; judul: string }[] = [
  { id: "todo", judul: "To Do" },
  { id: "progress", judul: "Dikerjakan" },
  { id: "review", judul: "Review" },
  { id: "done", judul: "Selesai" },
];

export const tugasAwal: Tugas[] = [
  { id: "t-01", judul: "Stock opname gudang utama", deskripsi: "Hitung ulang stok fisik dan cocokkan dengan sistem.", status: "todo", prioritas: "Tinggi", label: "Inventori", tenggat: "2026-10-30", progres: 0, komentar: 3, anggota: ["Bagus Saputra", "Silvi Sari"] },
  { id: "t-02", judul: "Follow up penawaran PT Sinar", deskripsi: "Kirim revisi harga untuk 50 unit smartwatch.", status: "todo", prioritas: "Sedang", label: "Sales", tenggat: "2026-10-29", progres: 0, komentar: 1, anggota: ["Reza Mahendra"] },
  { id: "t-03", judul: "Setup promo akhir tahun", deskripsi: "Atur diskon kategori elektronik di POS & toko online.", status: "todo", prioritas: "Rendah", label: "Marketing", tenggat: "2026-11-15", progres: 0, komentar: 0, anggota: ["Nadia Okta", "Dewi Anjani"] },
  { id: "t-04", judul: "Kirim pesanan grosir ORD-1039", deskripsi: "Packing 80 pcs pakaian untuk Toko Sari Jaya.", status: "progress", prioritas: "Tinggi", label: "Pengiriman", tenggat: "2026-10-28", progres: 60, komentar: 4, anggota: ["Yusuf Hakim"] },
  { id: "t-05", judul: "Rekonsiliasi kas Oktober", deskripsi: "Cocokkan transaksi POS dengan mutasi rekening.", status: "progress", prioritas: "Sedang", label: "Keuangan", tenggat: "2026-10-31", progres: 35, komentar: 2, anggota: ["Citra Lestari", "Raka Pradana"] },
  { id: "t-06", judul: "Tagih invoice jatuh tempo", deskripsi: "INV-2610-035 dan INV-2610-032 sudah lewat tempo.", status: "review", prioritas: "Tinggi", label: "Keuangan", tenggat: "2026-10-27", progres: 80, komentar: 6, anggota: ["Raka Pradana"] },
  { id: "t-07", judul: "Update katalog produk baru", deskripsi: "Unggah foto & deskripsi 12 produk kategori kecantikan.", status: "review", prioritas: "Rendah", label: "Produk", tenggat: "2026-11-02", progres: 90, komentar: 1, anggota: ["Putri Maharani"] },
  { id: "t-08", judul: "Restock teh hijau premium", deskripsi: "PO ke supplier untuk 200 kotak.", status: "done", prioritas: "Sedang", label: "Inventori", tenggat: "2026-10-24", progres: 100, komentar: 2, anggota: ["Bagus Saputra"] },
  { id: "t-09", judul: "Training kasir baru", deskripsi: "Pengenalan alur POS dan penutupan shift.", status: "done", prioritas: "Rendah", label: "SDM", tenggat: "2026-10-20", progres: 100, komentar: 0, anggota: ["Dewi Anjani", "Fikri Ramadhan"] },
];
