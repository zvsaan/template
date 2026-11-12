import type { NotificationItem } from "@/components/ui/notification/NotificationBell";

/** Notifikasi dummy untuk lonceng di header. */
export const notifications: NotificationItem[] = [
  { id: "1", title: "Pesanan baru", message: "Andi Wijaya memesan MacBook Pro 13\"", time: "5 menit lalu", type: "success" },
  { id: "2", title: "Stok menipis", message: "3 produk tersisa kurang dari 5 unit", time: "1 jam lalu", type: "warning" },
  { id: "3", title: "Pembayaran diterima", message: "Invoice INV-001 telah dibayar", time: "2 jam lalu", type: "info", read: true },
  { id: "4", title: "Pembayaran gagal", message: "Kartu pelanggan untuk ORD-1004 ditolak", time: "Kemarin", type: "error", read: true },
];
