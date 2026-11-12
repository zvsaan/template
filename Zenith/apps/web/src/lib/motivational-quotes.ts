export const MOTIVATIONAL_QUOTES = [
  "Data yang rapi membantu setiap keputusan menjadi lebih pasti.",
  "Ketelitian hari ini menjaga kelancaran operasional esok hari.",
  "Stok terpantau, transaksi tercatat, bisnis pun bergerak lebih tepat.",
  "Kerja yang konsisten menghasilkan pelayanan yang dapat dipercaya.",
  "Setiap transaksi yang tercatat adalah bagian dari bisnis yang sehat.",
  "Kualitas terbaik dimulai dari proses yang tertata.",
  "Catatan yang akurat memberi ruang bagi usaha untuk terus bertumbuh.",
  "Proses yang tertib membuat tim bergerak lebih cepat.",
  "Kolaborasi yang baik membuat pekerjaan berat terasa lebih ringan.",
  "Hari yang produktif dimulai dari informasi yang jelas.",
] as const

export function getRandomMotivationalQuote(): string {
  const index = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)
  return MOTIVATIONAL_QUOTES[index]
}
