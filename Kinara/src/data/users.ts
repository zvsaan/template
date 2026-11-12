/** Data pengguna dummy untuk contoh tabel. */

export type StatusPengguna = "Aktif" | "Pending" | "Nonaktif";

export type Pengguna = {
  id: string;
  nama: string;
  email: string;
  peran: string;
  proyek: string;
  tim: string[];
  anggaran: number;
  status: StatusPengguna;
  avatar?: string;
};

export const pengguna: Pengguna[] = [
  { id: "u-01", nama: "Lindsey Curtis", email: "lindsey@contoh.id", peran: "Web Designer", proyek: "Agency Website", tim: ["Raka", "Nadia", "Bagus"], anggaran: 3_900_000, status: "Aktif", avatar: "/images/user/user-01.jpg" },
  { id: "u-02", nama: "Kaiya George", email: "kaiya@contoh.id", peran: "Project Manager", proyek: "Technology", tim: ["Silvi", "Yusuf"], anggaran: 24_900_000, status: "Pending", avatar: "/images/user/user-02.jpg" },
  { id: "u-03", nama: "Zain Geidt", email: "zain@contoh.id", peran: "Content Writer", proyek: "Blog Writing", tim: ["Dewi"], anggaran: 12_700_000, status: "Aktif", avatar: "/images/user/user-03.jpg" },
  { id: "u-04", nama: "Abram Schleifer", email: "abram@contoh.id", peran: "Digital Marketer", proyek: "Social Media", tim: ["Reza", "Putri", "Fikri"], anggaran: 2_800_000, status: "Nonaktif", avatar: "/images/user/user-04.jpg" },
  { id: "u-05", nama: "Carla George", email: "carla@contoh.id", peran: "Front-end Developer", proyek: "Website", tim: ["Citra", "Bayu", "Laras"], anggaran: 4_500_000, status: "Aktif" },
  { id: "u-06", nama: "Raka Pradana", email: "raka@contoh.id", peran: "Back-end Developer", proyek: "API Gateway", tim: ["Nadia"], anggaran: 18_200_000, status: "Aktif" },
  { id: "u-07", nama: "Nadia Okta", email: "nadia@contoh.id", peran: "UI/UX Designer", proyek: "Mobile App", tim: ["Raka", "Silvi"], anggaran: 9_600_000, status: "Pending" },
  { id: "u-08", nama: "Bagus Saputra", email: "bagus@contoh.id", peran: "QA Engineer", proyek: "Mobile App", tim: ["Yusuf"], anggaran: 6_100_000, status: "Aktif" },
  { id: "u-09", nama: "Silvi Sari", email: "silvi@contoh.id", peran: "Data Analyst", proyek: "Dashboard BI", tim: ["Dewi", "Reza"], anggaran: 11_300_000, status: "Nonaktif" },
  { id: "u-10", nama: "Yusuf Hakim", email: "yusuf@contoh.id", peran: "DevOps Engineer", proyek: "Infrastruktur", tim: ["Bagus"], anggaran: 15_000_000, status: "Aktif" },
  { id: "u-11", nama: "Dewi Anjani", email: "dewi@contoh.id", peran: "Product Owner", proyek: "Dashboard BI", tim: ["Silvi", "Citra"], anggaran: 21_400_000, status: "Aktif" },
  { id: "u-12", nama: "Reza Mahendra", email: "reza@contoh.id", peran: "Copywriter", proyek: "Social Media", tim: ["Abram"], anggaran: 3_200_000, status: "Pending" },
];
