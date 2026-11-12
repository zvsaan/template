/**
 * Anggota tim dummy — satu sumber untuk Data Table, demo Avatar, demo Data
 * Table, dan Kanban. Nilai turunan dihitung dari indeks agar stabil.
 */

export const ROLES = ["Admin", "Editor", "Viewer"] as const
export const MEMBER_STATUS = ["Aktif", "Nonaktif", "Diundang"] as const

export type MemberStatus = (typeof MEMBER_STATUS)[number]

export type Member = {
  id: number
  nama: string
  email: string
  peran: string
  status: MemberStatus
  progres: number
  skor: number
  bergabung: string
}

export const TEAM_NAMES = [
  "Ayu Lestari",
  "Bima Sakti",
  "Citra Dewi",
  "Dewi Anggraini",
  "Eko Prasetyo",
  "Fajar Nugraha",
  "Gita Savitri",
  "Hadi Wijaya",
  "Indra Kusuma",
  "Joko Susilo",
  "Kiki Amalia",
  "Lala Karmela",
  "Maya Sari",
  "Nana Mirdad",
  "Oka Antara",
  "Putri Ayu",
  "Qori Sandi",
  "Rafi Aditya",
  "Sari Nila",
  "Tono Hartono",
  "Umar Said",
  "Vina Panduwinata",
  "Wawan Setiawan",
  "Yuni Shara",
]

export const toEmail = (nama: string) => `${nama.toLowerCase().replace(/\s+/g, ".")}@nautica.id`

export const members: Member[] = TEAM_NAMES.map((nama, i) => ({
  id: i + 1,
  nama,
  email: toEmail(nama),
  peran: ROLES[i % 3],
  status: MEMBER_STATUS[i % 3],
  progres: 20 + ((i * 23) % 80),
  skor: 40 + ((i * 17) % 60),
  bergabung: `${(i % 28) + 1} ${["Jan", "Feb", "Mar", "Apr"][i % 4]} 2026`,
}))
