import type { Role, User } from "@zenith/shared"

export const roles: Role[] = [
  { id: "role-admin", nama: "Super Admin", deskripsi: "Akses penuh ke seluruh menu dan pengaturan.", izin: ["*"] },
  {
    id: "role-manager",
    nama: "Manager",
    deskripsi: "Mengelola proyek, klien, dan pesanan tim.",
    izin: ["proyek.lihat", "klien.lihat", "pesanan.lihat", "pengaturan.lihat"],
  },
  { id: "role-sales", nama: "Sales", deskripsi: "Mencatat klien dan pesanan.", izin: ["klien.lihat", "pesanan.lihat"] },
  { id: "role-viewer", nama: "Viewer", deskripsi: "Hanya melihat dashboard dan proyek.", izin: ["proyek.lihat"] },
]

export const users: User[] = [
  { id: "u-01", nama: "Dimas Pratama", email: "dimas@zenith.id", roleId: "role-admin", status: "Aktif", terakhirAktif: "2026-10-27 09:12" },
  { id: "u-02", nama: "Ayu Lestari", email: "ayu@zenith.id", roleId: "role-manager", status: "Aktif", terakhirAktif: "2026-10-27 08:40" },
  { id: "u-03", nama: "Bima Sakti", email: "bima@zenith.id", roleId: "role-manager", status: "Aktif", terakhirAktif: "2026-10-26 17:05" },
  { id: "u-04", nama: "Citra Dewi", email: "citra@zenith.id", roleId: "role-sales", status: "Aktif", terakhirAktif: "2026-10-27 10:21" },
  { id: "u-05", nama: "Eko Prasetyo", email: "eko@zenith.id", roleId: "role-sales", status: "Aktif", terakhirAktif: "2026-10-25 14:30" },
  { id: "u-06", nama: "Fajar Nugraha", email: "fajar@zenith.id", roleId: "role-sales", status: "Diundang", terakhirAktif: "-" },
  { id: "u-07", nama: "Gita Savitri", email: "gita@zenith.id", roleId: "role-viewer", status: "Aktif", terakhirAktif: "2026-10-24 11:02" },
  { id: "u-08", nama: "Hadi Wijaya", email: "hadi@zenith.id", roleId: "role-manager", status: "Nonaktif", terakhirAktif: "2026-09-30 16:45" },
  { id: "u-09", nama: "Indra Kusuma", email: "indra@zenith.id", roleId: "role-sales", status: "Aktif", terakhirAktif: "2026-10-26 09:58" },
  { id: "u-10", nama: "Joko Susilo", email: "joko@zenith.id", roleId: "role-viewer", status: "Diundang", terakhirAktif: "-" },
]
