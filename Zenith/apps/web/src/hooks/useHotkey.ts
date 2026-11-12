"use client"
import { useEffect, useRef } from "react"

export interface Kombinasi {
  /** Nama tombol seperti yang dilaporkan peramban: "n", "Enter", "F9", "Insert", "/". */
  key: string
  /** Ctrl di Windows, Cmd di macOS — keduanya diterima tanpa perlu ditulis dua kali. */
  ctrl?: boolean
  shift?: boolean
  alt?: boolean
  /** Tetap berlaku walau kursor sedang berada di kotak isian.
   *
   *  Bawaannya sudah benar untuk hampir semua kasus, jadi jarang perlu ditulis:
   *  kombinasi bermodifier dan tombol fungsi (F9, Insert, Escape) tetap jalan
   *  sambil mengetik, sedangkan huruf tunggal seperti "/" tidak — kalau jalan,
   *  huruf itu tidak akan pernah bisa diketik ke dalam isian. */
  saatMengetik?: boolean
  /** Nama lain untuk `saatMengetik`. */
  allowInEditable?: boolean
}

function diIsian(elemen: Element | null): boolean {
  if (!elemen) return false
  const tag = elemen.tagName
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true
  return (elemen as HTMLElement).isContentEditable
}

function bawaanSaatMengetik(kombinasi: Kombinasi): boolean {
  if (kombinasi.saatMengetik !== undefined) return kombinasi.saatMengetik
  if (kombinasi.allowInEditable !== undefined) return kombinasi.allowInEditable
  if (kombinasi.ctrl || kombinasi.alt) return true
  return /^F\d+$/.test(kombinasi.key) || kombinasi.key === "Insert" || kombinasi.key === "Escape"
}

/** Pintasan papan ketik yang berlaku selama komponennya terpasang.
 *
 *  `aksi` disimpan di dalam ref, sehingga pendengarnya dipasang sekali saja dan
 *  tidak ikut dipasang-lepas setiap kali komponennya digambar ulang — jebakan
 *  yang gampang terlewat karena akibatnya tidak terlihat, hanya terasa sebagai
 *  halaman yang makin berat.
 *
 *  `aktif` dipakai untuk mematikan pintasan sementara, misalnya Ctrl+N saat
 *  formulirnya memang sudah terbuka. */
export function useHotkey(kombinasi: Kombinasi, aksi: () => void, aktif = true) {
  const aksiRef = useRef(aksi)
  useEffect(() => { aksiRef.current = aksi })

  const { key, ctrl, shift, alt } = kombinasi
  const bolehSaatMengetik = bawaanSaatMengetik(kombinasi)

  useEffect(() => {
    if (!aktif) return
    const tekan = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== key.toLowerCase()) return
      // Ctrl dan Cmd disamakan supaya satu penulisan cukup untuk Windows dan Mac.
      if (Boolean(ctrl) !== (event.ctrlKey || event.metaKey)) return
      if (Boolean(alt) !== event.altKey) return
      // Shift hanya diperiksa kalau diminta: "?" sendiri sudah mengandung Shift
      // pada papan ketik biasa, dan memaksanya cocok justru membuatnya mati.
      if (shift !== undefined && shift !== event.shiftKey) return
      if (!bolehSaatMengetik && diIsian(document.activeElement)) return
      event.preventDefault()
      aksiRef.current()
    }
    window.addEventListener("keydown", tekan)
    return () => window.removeEventListener("keydown", tekan)
  }, [key, ctrl, shift, alt, bolehSaatMengetik, aktif])
}

/** Memindahkan kursor ke isian pertama begitu halaman atau formulir terbuka.
 *
 *  Dipakai supaya Ctrl+N benar-benar berarti "mulai mengisi", bukan sekadar
 *  "buka formulir lalu cari sendiri kotak pertamanya dengan mouse".
 *
 *  Isian yang dituju ditandai `data-fokus-awal` di pemanggilnya — bukan ditebak
 *  dari urutan DOM — karena isian pertama tidak selalu yang paling masuk akal
 *  untuk diisi duluan (tanggal, misalnya, sudah terisi hari ini). */
export function useFokusAwal(
  wadah: React.RefObject<HTMLElement | null>,
  siap = true,
) {
  useEffect(() => {
    if (!siap) return
    // Ditunda satu bingkai: saat efek ini jalan, elemennya sudah ada di DOM
    // tetapi peramban belum tentu selesai menatanya, dan fokus ke elemen yang
    // belum tergambar kadang langsung lepas lagi.
    const id = requestAnimationFrame(() => {
      const wadahnya = wadah.current
      if (!wadahnya) return
      const ditandai = wadahnya.querySelector<HTMLElement>("[data-fokus-awal]")
      const sasaran = ditandai
        ? (ditandai.matches("input,select,textarea,button") ? ditandai : ditandai.querySelector<HTMLElement>("input,select,textarea,button"))
        : wadahnya.querySelector<HTMLElement>("input:not([disabled]),select:not([disabled]),textarea:not([disabled])")
      // `preventScroll` dipasang karena memberi fokus PADA DIRINYA menggulir
      // halaman ke elemen itu. Saat formulir baru dibuka hal itu tidak terasa —
      // layarnya memang sudah di puncak. Yang terasa adalah ketika formulirnya
      // dipasang ulang sementara pemakai sedang membaca bagian bawah: layarnya
      // tersentak ke atas tanpa ada yang memintanya.
      sasaran?.focus({ preventScroll: true })
      if (sasaran instanceof HTMLInputElement) sasaran.select()
    })
    return () => cancelAnimationFrame(id)
  }, [wadah, siap])
}
