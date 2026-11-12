import { WifiOff } from "lucide-react"

/** Ditampilkan service worker ketika halaman diminta tanpa jaringan sama sekali.
 *  Sengaja tidak memakai AppLayout: menu dan data di dalamnya butuh sesi dan
 *  jaringan, sedangkan halaman ini justru dipakai saat keduanya tidak ada. */
export default function OfflinePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-app-mesh p-6">
      <div className="w-full max-w-md rounded-[32px] bg-white/95 p-8 text-center shadow-xl dark:bg-surface">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-surface-hover dark:text-fg-muted">
          <WifiOff className="h-8 w-8" />
        </div>
        <h1 className="text-xl font-black tracking-tight text-slate-900 dark:text-fg">Tidak Ada Koneksi</h1>
        <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600 dark:text-fg-muted">
          Halaman ini belum bisa dibuka karena perangkat sedang tidak terhubung
          jaringan. Data yang sudah tersimpan tidak hilang — coba lagi setelah
          koneksinya kembali.
        </p>
      </div>
    </div>
  )
}
