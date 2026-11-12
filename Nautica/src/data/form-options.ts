/** Opsi contoh untuk halaman Elemen Form. */

export const roleOptions = [
  { value: "admin", label: "Admin", description: "Akses penuh", group: "Internal" },
  { value: "editor", label: "Editor", description: "Bisa mengubah konten", group: "Internal" },
  { value: "viewer", label: "Viewer", description: "Hanya lihat", group: "Eksternal" },
  { value: "guest", label: "Tamu", description: "Akses terbatas", group: "Eksternal", disabled: true },
]

export const cityOptions = [
  "Jakarta",
  "Bandung",
  "Surabaya",
  "Yogyakarta",
  "Semarang",
  "Medan",
  "Makassar",
  "Denpasar",
  "Malang",
  "Bogor",
].map((c) => ({
  value: c.toLowerCase(),
  label: c,
}))
