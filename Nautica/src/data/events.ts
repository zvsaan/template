export type EventTone = "primary" | "success" | "warning" | "danger"

/** Agenda contoh untuk Kalender; `day` = tanggal di bulan berjalan. */
export const seedEvents: { id: number; day: number; title: string; tone: EventTone }[] = [
  { id: 1, day: 3, title: "Meeting sprint", tone: "primary" },
  { id: 2, day: 12, title: "Rilis v2.0", tone: "success" },
  { id: 3, day: 18, title: "Deadline laporan", tone: "danger" },
  { id: 4, day: 18, title: "Review desain", tone: "warning" },
]
