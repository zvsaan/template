/**
 * Warna grafik per kategori (donut "Beban per Kategori" & daftar rinciannya).
 *
 * Delapan warna kategorikal berurutan TETAP — tidak diputar ulang. Dulu enam
 * warna dipakai berulang untuk 17 kategori, sehingga dua kategori berbeda
 * tampil dengan warna sama (Material Toko & Kantor sama-sama biru) dan
 * legendanya tidak bisa dipakai menebak potongan. Kategori ke-9 dan
 * seterusnya (ekor kecil) memakai satu abu-abu netral; namanya tetap terbaca
 * lewat tooltip dan daftar rincian berlabel di samping donut.
 *
 * Palet diuji dengan validator skill dataviz (lightness, chroma, separasi
 * buta warna, kontras) terhadap --surface-card terang #ffffff dan gelap
 * #1e293b: semua lolos. Beberapa warna < 3:1 terhadap latar, sehingga
 * identitasnya wajib juga ditulis — daftar rincian berlabel memenuhinya.
 */
const TERANG = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#4a3aa7", "#e34948"];
const GELAP = ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#008300", "#9085e9", "#e66767"];
const EKOR = { terang: "#a8a29e", gelap: "#64748b" };

/** Warna baris ke-`i` dari daftar yang SUDAH diurutkan terbesar dulu. */
export const warnaKategori = (i: number, gelap: boolean) =>
  i < TERANG.length ? (gelap ? GELAP : TERANG)[i] : gelap ? EKOR.gelap : EKOR.terang;

/**
 * Untuk grafik yang ekornya sudah digabung server jadi "N kategori lain"
 * (Dashboard, Laporan Keuangan — lihat lipatKategori): potongan gabungan itu
 * abu-abu, sisanya berwarna urut.
 */
export const warnaDaftarKategori = (daftar: { kategori: string }[], gelap: boolean) =>
  daftar.map((k, i) => (/ kategori lain$/.test(k.kategori) ? warnaKategori(Number.MAX_SAFE_INTEGER, gelap) : warnaKategori(i, gelap)));
