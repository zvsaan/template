"use client";

import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import NotificationBell from "@/components/ui/notification/NotificationBell";
import { useToast } from "@/components/ui/toast/ToastContext";
import { notifications } from "@/data/notifications";

export default function NotificationsExample() {
  const toast = useToast();

  return (
    <div className="space-y-6">
      <ComponentCard title="Toast" desc="Notifikasi sementara di kanan atas, hilang otomatis">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" onClick={() => toast.success("Data berhasil disimpan!", "Berhasil")}>Success</Button>
          <Button variant="outline" size="sm" onClick={() => toast.error("Gagal menyimpan data.", "Error")}>Error</Button>
          <Button variant="outline" size="sm" onClick={() => toast.warning("Kuota hampir habis.", "Perhatian")}>Warning</Button>
          <Button variant="outline" size="sm" onClick={() => toast.info("Ada pembaruan sistem.")}>Info</Button>
        </div>
        <div className="space-y-1 rounded-xl bg-gray-50 p-4 font-mono text-xs text-gray-700 dark:bg-gray-800/50 dark:text-gray-300">
          <p>{`const toast = useToast();`}</p>
          <p>{`toast.success("Pesan", "Judul opsional");`}</p>
          <p>{`toast.error(...) / toast.warning(...) / toast.info(...)`}</p>
        </div>
      </ComponentCard>

      <ComponentCard title="Notification Bell" desc="Ikon dengan jumlah belum dibaca + daftar dropdown">
        <div className="flex items-center gap-6">
          <NotificationBell
            items={notifications}
            onMarkAllRead={() => toast.success("Semua ditandai dibaca")}
            onViewAll={() => toast.info("Buka halaman notifikasi")}
            onItemClick={(n) => toast.info(n.message, n.title)}
          />
          <span className="text-sm text-(--text-caption)">← Klik lonceng</span>
        </div>
      </ComponentCard>
    </div>
  );
}
