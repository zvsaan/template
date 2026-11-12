/** Aturan pengisian formulir yang dipakai semua transaksi.
 *
 *  Tombol simpan sengaja TIDAK pernah dimatikan. Tombol mati tidak memberi tahu
 *  apa yang kurang — pemakai hanya melihat tombol abu-abu lalu menebak sendiri.
 *  Lebih baik tombolnya tetap bisa ditekan, lalu sistem menunjukkan dengan jelas
 *  kolom mana yang belum diisi.
 */

export interface FieldRule {
  /** Kunci kolom pada state formulir. */
  key: string
  /** Nama kolom seperti yang tertulis di layar, dipakai pada pesan galat. */
  label: string
}

export type FormErrors = Record<string, string>

/** Memeriksa kolom wajib yang masih kosong. Nilai berupa spasi dianggap kosong,
 *  sebab pemakai kerap menekan spasi lalu mengira kolomnya sudah terisi. */
export function validateRequired(values: Record<string, unknown>, rules: FieldRule[]): FormErrors {
  const errors: FormErrors = {}
  for (const rule of rules) {
    const value = values[rule.key]
    const empty =
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "") ||
      (typeof value === "number" && Number.isNaN(value))
    if (empty) errors[rule.key] = `${rule.label} wajib diisi`
  }
  return errors
}

/** Ringkasan singkat untuk ditampilkan di atas tombol simpan. Menyebut nama
 *  kolomnya, bukan sekadar "ada kolom yang belum diisi", supaya pemakai langsung
 *  tahu ke mana harus kembali. */
export function summarizeErrors(errors: FormErrors, rules: FieldRule[]): string {
  const names = rules.filter(rule => errors[rule.key]).map(rule => rule.label)
  if (names.length === 0) return ""
  if (names.length === 1) return `${names[0]} belum diisi.`
  const last = names.pop()
  return `${names.join(", ")} dan ${last} belum diisi.`
}

/** Memindahkan kursor ke kolom pertama yang bermasalah.
 *
 *  Penandanya dipasang pada elemen pembungkus, bukan pada komponennya langsung,
 *  sebab tidak semua komponen isian meneruskan atribut asing ke elemen dalamnya.
 *  Dari pembungkus itu dicari elemen pertama yang bisa menerima fokus. */
export function focusFirstError(errors: FormErrors, rules: FieldRule[]) {
  const first = rules.find(rule => errors[rule.key])
  if (!first) return
  const host = document.querySelector<HTMLElement>(`[data-field="${first.key}"]`)
  if (!host) return
  const target = host.matches("input,button,select,textarea")
    ? host
    : host.querySelector<HTMLElement>("input,button,select,textarea")
  host.scrollIntoView({ block: "center", behavior: "smooth" })
  target?.focus()
}
