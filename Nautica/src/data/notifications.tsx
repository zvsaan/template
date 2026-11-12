import type { NotificationItem } from "@/components/ui"

/** Notifikasi terbaru — tampil di lonceng topbar. */
export const notifications: NotificationItem[] = [
  {
    id: 1,
    author: "Terry Franci",
    message: (
      <>
        meminta izin untuk mengubah <b>Project – Nganter App</b>
      </>
    ),
    time: "5 menit lalu",
    category: "Project",
    unread: true,
  },
  {
    id: 2,
    author: "Alena Franci",
    message: (
      <>
        mengomentari tugas <b>Desain halaman login</b>
      </>
    ),
    time: "8 menit lalu",
    category: "Task",
    unread: true,
  },
  {
    id: 3,
    author: "Jocelyn Kenter",
    message: (
      <>
        menandai kamu di <b>Laporan bulanan</b>
      </>
    ),
    time: "15 menit lalu",
    category: "Report",
  },
  {
    id: 4,
    author: "Brandon Philips",
    message: (
      <>
        mengunggah 3 file ke <b>Aset brand</b>
      </>
    ),
    time: "1 jam lalu",
    category: "Files",
  },
]

/** Riwayat lengkap untuk halaman Notifikasi. */
export const allNotifications: NotificationItem[] = [
  ...notifications,
  {
    id: 5,
    author: "Sistem",
    message: (
      <>
        Backup mingguan <b>berhasil</b>
      </>
    ),
    time: "Kemarin",
    category: "Sistem",
  },
  {
    id: 6,
    author: "Lindsey Curtis",
    message: (
      <>
        menyetujui invoice <b>#INV-0031</b>
      </>
    ),
    time: "Kemarin",
    category: "Keuangan",
  },
  {
    id: 7,
    author: "Zain Geidt",
    message: (
      <>
        mengubah jadwal <b>Sprint review</b> ke Jumat
      </>
    ),
    time: "2 hari lalu",
    category: "Kalender",
  },
]
