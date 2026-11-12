import type { KeyboardEvent } from "react"

/** Isian yang boleh menerima kursor, dalam urutan tampilnya di layar.
 *
 *  `button[role="combobox"]` ikut karena dropdown di aplikasi ini bukan <select>
 *  bawaan melainkan tombol yang membuka daftar; tanpa itu, Enter melompati
 *  setiap pilihan supplier, lokasi, dan akun.
 *
 *  `button[aria-haspopup="dialog"]` disediakan untuk kolom yang wujudnya tombol
 *  pembuka jendela. Kolom tanggal SUDAH TIDAK termasuk: ia kini kolom ketik biasa
 *  (dd/mm/yyyy) yang tertangkap oleh `input`, dan ikon kalendernya sengaja diberi
 *  `tabIndex={-1}` supaya tidak ikut menjadi perhentian — berhenti di ikon hanya
 *  menambah satu ketukan sebelum sampai ke kolom berikutnya. */
const ISIAN = [
  "input:not([disabled])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  'button[role="combobox"]:not([disabled])',
  'button[aria-haspopup="dialog"]:not([disabled])',
].join(",")

/** Enter memajukan kursor ke isian berikutnya, bukan menyimpan.
 *
 *  Ini kebiasaan yang dibawa dari aplikasi desktop lama: satu tangan di angka,
 *  satu jari di Enter, tanpa pernah menyentuh mouse. Di web, Enter di dalam
 *  <form> justru menyimpan — dan itu berarti transaksi bisa tersimpan setengah
 *  jadi hanya karena kebiasaan mengetik. Jadi perilakunya dibalik: maju terus,
 *  dan menyimpan hanya kalau `diUjung` memang diberikan.
 *
 *  Dipakai bersama di seluruh formulir supaya tidak ada layar yang perilakunya
 *  berbeda sendiri.
 */
export function enterMaju(diUjung?: (wadah: HTMLElement) => void) {
  return (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Enter") return
    // Sudah diurus komponen di dalamnya — kolom kode barang dan dropdown punya
    // cara majunya sendiri. Tanpa penjagaan ini kursornya melompat dua kali.
    if (event.defaultPrevented) return
    if (event.ctrlKey || event.metaKey || event.altKey) return

    const sasaran = event.target as HTMLElement
    // Catatan memang butuh Enter untuk ganti baris.
    if (sasaran.tagName === "TEXTAREA") return

    const daftar = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(ISIAN))
      .filter(el => el.tabIndex !== -1 && el.offsetParent !== null)
    const posisi = daftar.indexOf(sasaran)
    event.preventDefault()

    if (posisi >= 0 && posisi < daftar.length - 1) {
      const berikutnya = daftar[posisi + 1]
      berikutnya.focus()
      // Isian angka yang sudah ada isinya langsung tersorot, jadi mengetik
      // menimpanya alih-alih menyambung di belakang angka lama.
      if (berikutnya instanceof HTMLInputElement) berikutnya.select()
      return
    }
    diUjung?.(event.currentTarget)
  }
}
