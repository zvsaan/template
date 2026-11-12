/** Agenda dummy untuk halaman Kalender. Tanggal relatif terhadap bulan berjalan. */

export type WarnaAgenda = "primary" | "success" | "warning" | "danger";

export type Agenda = {
  id: string;
  judul: string;
  /** Format YYYY-MM-DD */
  tanggal: string;
  warna: WarnaAgenda;
};

const pad = (n: number) => String(n).padStart(2, "0");

function tanggalBulanIni(hari: number) {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(hari)}`;
}

export const agendaAwal: Agenda[] = [
  { id: "1", judul: "Rapat tim mingguan", tanggal: tanggalBulanIni(3), warna: "primary" },
  { id: "2", judul: "Rilis versi 2.0", tanggal: tanggalBulanIni(8), warna: "success" },
  { id: "3", judul: "Review desain", tanggal: tanggalBulanIni(8), warna: "warning" },
  { id: "4", judul: "Tenggat laporan", tanggal: tanggalBulanIni(15), warna: "danger" },
  { id: "5", judul: "Demo ke klien", tanggal: tanggalBulanIni(21), warna: "primary" },
  { id: "6", judul: "Outing kantor", tanggal: tanggalBulanIni(26), warna: "success" },
];
