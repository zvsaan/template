"use client";

/** Sisi terpanjang hasil kompresi — sama dengan batas di server (`uploads.ts`). */
const SISI_TERPANJANG_MAKS = 1920;
const KUALITAS = 0.82;

/**
 * Mengecilkan foto DI PERANGKAT sebelum dikirim.
 *
 * Kenapa di perangkat, padahal server sudah mengompres? Karena kompresi server
 * baru berjalan SETELAH foto asli selesai terkirim. Foto kamera tablet 12 MP
 * berukuran ±3–6 MB; lewat koneksi seluler yang unggahannya 1–3 Mbps, itu
 * 15–45 detik hanya untuk mengirim — lalu server masih butuh ±7 detik untuk
 * membongkarnya dengan Jimp (JavaScript murni). Dikecilkan di sini dulu,
 * yang terkirim tinggal ±300–500 KB dan pekerjaan server ikut ringan.
 *
 * Hanya JPEG dan WebP yang dikecilkan. PNG dibiarkan karena bisa transparan
 * (logo), dan PDF jelas bukan gambar. Bila browser tidak mampu (perangkat
 * sangat lama), berkas asli dikembalikan apa adanya — server tetap
 * mengompresnya, hanya lebih lambat. Kompresi di sini adalah percepatan,
 * bukan pengaman: batas ukuran dan pemeriksaan isi tetap dijaga server.
 */
export async function kompresGambar(file: File): Promise<File> {
  if (file.type !== "image/jpeg" && file.type !== "image/webp") return file;
  if (typeof createImageBitmap !== "function") return file;

  let bitmap: ImageBitmap | null = null;
  try {
    // "from-image" memutar foto sesuai EXIF; tanpa ini foto tegak dari
    // kamera tablet bisa tersimpan miring.
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const skala = Math.min(1, SISI_TERPANJANG_MAKS / Math.max(bitmap.width, bitmap.height));

    // Sudah kecil dan ringan — tidak ada untungnya dienkode ulang.
    if (skala === 1 && file.size <= 800 * 1024) return file;

    const lebar = Math.round(bitmap.width * skala);
    const tinggi = Math.round(bitmap.height * skala);
    const kanvas = document.createElement("canvas");
    kanvas.width = lebar;
    kanvas.height = tinggi;
    const ctx = kanvas.getContext("2d");
    if (!ctx) return file;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, 0, 0, lebar, tinggi);

    const blob = await new Promise<Blob | null>((selesai) => kanvas.toBlob(selesai, "image/jpeg", KUALITAS));
    // Hasil yang malah lebih besar (jarang, tapi bisa) tidak dipakai.
    if (!blob || blob.size >= file.size) return file;

    const nama = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], nama, { type: "image/jpeg", lastModified: file.lastModified });
  } catch {
    return file;
  } finally {
    bitmap?.close();
  }
}
