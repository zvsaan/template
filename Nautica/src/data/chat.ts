import type { ChatMessage } from "@/components/ui"

export const contacts = [
  { name: "Kaiya George", last: "Oke, nanti aku kirim filenya", time: "15 mnt", unread: 2, status: "online" as const },
  { name: "Lindsey Curtis", last: "Terima kasih!", time: "30 mnt", status: "online" as const },
  { name: "Zain Geidt", last: "Bisa meeting jam 3?", time: "1 jam", unread: 1, status: "away" as const },
  { name: "Carla George", last: "Sudah aku review ya", time: "2 jam", status: "offline" as const },
  { name: "Abram Schleifer", last: "👍", time: "Kemarin", status: "busy" as const },
]

export const initialMessages: ChatMessage[] = [
  { id: 1, author: "Kaiya George", text: "Halo! Progres desain dashboard gimana?", time: "10.02" },
  { id: 2, author: "Saya", text: "Sudah 80%, tinggal halaman tabel.", time: "10.05", me: true },
  { id: 3, author: "Kaiya George", text: "Mantap. Nanti kirim preview-nya ya.", time: "10.06" },
  { id: 4, author: "Saya", text: "Siap, sore ini aku kirim.", time: "10.07", me: true },
]
