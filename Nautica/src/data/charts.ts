/** Data contoh untuk halaman Chart (selain data penjualan di sales.ts). */

export const deviceShare = [
  { name: "Desktop", value: 55 },
  { name: "Mobile", value: 35 },
  { name: "Tablet", value: 10 },
]

export const radialTargets = [
  { name: "A", value: 80 },
  { name: "B", value: 60 },
  { name: "C", value: 40 },
]

export const skillComparison = [
  { k: "Desain", a: 90, b: 60 },
  { k: "Frontend", a: 75, b: 95 },
  { k: "Backend", a: 40, b: 85 },
  { k: "Riset", a: 85, b: 50 },
  { k: "Komunikasi", a: 80, b: 70 },
  { k: "Manajemen", a: 65, b: 55 },
]

const HOURS = ["00", "03", "06", "09", "12", "15", "18", "21"]
const BASE_ACTIVITY = [1, 0, 2, 12, 18, 15, 9, 4]

export const activityHeatmap = {
  columns: HOURS,
  rows: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((label, i) => ({
    label,
    values: BASE_ACTIVITY.map((v, j) => Math.round(v * (1 + ((i * 7 + j) % 5) / 6))),
  })),
}
