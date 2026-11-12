/** Pelanggan dummy — dirujuk oleh Pesanan dan Invoice. */

export type Pelanggan = {
  id: string;
  nama: string;
  perusahaan?: string;
  email: string;
  telepon: string;
  kota: string;
  segmen: "Retail" | "Grosir" | "Korporat";
  bergabung: string;
  avatar?: string;
};

export const pelanggan: Pelanggan[] = [
  { id: "cus-01", nama: "Andi Wijaya", email: "andi@contoh.id", telepon: "+62 812 1111 2201", kota: "Jakarta", segmen: "Retail", bergabung: "2025-02-14", avatar: "/images/user/user-01.jpg" },
  { id: "cus-02", nama: "Nadia Okta", perusahaan: "PT Kreasi Nusantara", email: "nadia@kreasi.co.id", telepon: "+62 812 1111 2202", kota: "Bandung", segmen: "Korporat", bergabung: "2025-03-02", avatar: "/images/user/user-02.jpg" },
  { id: "cus-03", nama: "Bagus Saputra", email: "bagus@contoh.id", telepon: "+62 812 1111 2203", kota: "Surabaya", segmen: "Retail", bergabung: "2025-04-19", avatar: "/images/user/user-03.jpg" },
  { id: "cus-04", nama: "Silvi Sari", perusahaan: "Toko Sari Jaya", email: "silvi@sarijaya.id", telepon: "+62 812 1111 2204", kota: "Medan", segmen: "Grosir", bergabung: "2025-05-07", avatar: "/images/user/user-04.jpg" },
  { id: "cus-05", nama: "Yusuf Hakim", email: "yusuf@contoh.id", telepon: "+62 812 1111 2205", kota: "Yogyakarta", segmen: "Retail", bergabung: "2025-06-23" },
  { id: "cus-06", nama: "Dewi Anjani", perusahaan: "CV Anjani Mandiri", email: "dewi@anjani.id", telepon: "+62 812 1111 2206", kota: "Semarang", segmen: "Grosir", bergabung: "2025-07-11" },
  { id: "cus-07", nama: "Reza Mahendra", perusahaan: "PT Sinar Teknologi", email: "reza@sinartek.co.id", telepon: "+62 812 1111 2207", kota: "Jakarta", segmen: "Korporat", bergabung: "2025-08-30" },
  { id: "cus-08", nama: "Putri Maharani", email: "putri@contoh.id", telepon: "+62 812 1111 2208", kota: "Denpasar", segmen: "Retail", bergabung: "2025-09-15" },
  { id: "cus-09", nama: "Fikri Ramadhan", email: "fikri@contoh.id", telepon: "+62 812 1111 2209", kota: "Makassar", segmen: "Retail", bergabung: "2026-01-08" },
  { id: "cus-10", nama: "Citra Lestari", perusahaan: "Lestari Store", email: "citra@lestari.id", telepon: "+62 812 1111 2210", kota: "Bandung", segmen: "Grosir", bergabung: "2026-03-21" },
];

export const pelangganById = (id: string) => pelanggan.find((p) => p.id === id);
