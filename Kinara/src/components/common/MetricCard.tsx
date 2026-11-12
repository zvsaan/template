"use client";

import type { ReactNode } from "react";
import Card from "@/components/ui/card/Card";

export type MetricTone = "primary" | "success" | "warning" | "info" | "error" | "neutral";

const toneClass: Record<MetricTone, string> = {
  primary: "bg-(--color-primary-light) text-(--color-primary)",
  success: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
  warning: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
  info: "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400",
  error: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400",
  neutral: "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300",
};

/**
 * Warna ANGKA-nya, bukan ikonnya.
 *
 * Dipusatkan di sini supaya tiap halaman tidak menuliskan kelas warnanya
 * sendiri-sendiri: angka positif/masuk hijau, angka negatif/keluar merah.
 */
const valueToneClass: Record<"success" | "error" | "warning" | "default", string> = {
  success: "text-emerald-600 dark:text-emerald-400",
  error: "text-red-600 dark:text-red-400",
  warning: "text-amber-600 dark:text-amber-400",
  default: "text-(--text-heading)",
};

const sparkStroke: Record<MetricTone, string> = {
  primary: "var(--color-primary)",
  success: "#10b981",
  warning: "#f59e0b",
  info: "#0ea5e9",
  error: "#ef4444",
  neutral: "#94a3b8",
};

/**
 * Sparkline SVG ringan (tanpa library chart) untuk kartu statistik —
 * angka besar, ikon kotak berwarna
 * di kanan, lalu baris bawah berisi badge tren + garis tren mini.
 */
function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (data.length < 2) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 26 - ((value - min) / span) * 22;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-7 w-24" aria-hidden="true">
      <polyline points={points} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export type MetricCardProps = {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  tone?: MetricTone;
  /** teks kecil di bawah angka (mis. "dari 6 total pesanan") */
  caption?: string;
  /** badge tren kecil, mis. "+12%" */
  trend?: string;
  trendTone?: "up" | "down" | "flat";
  spark?: number[];
  className?: string;
  /** "lg" untuk angka yang perlu menonjol paling utama di halaman (mis. total pendapatan). */
  size?: "md" | "lg";
  /**
   * Warna angkanya. Dibiarkan kosong untuk angka yang netral; diisi "error"
   * untuk pengeluaran dan "success" untuk pemasukan.
   */
  valueTone?: "success" | "error" | "warning";
  /** kalau diisi, kartu jadi bisa diklik (mis. buka halaman rincian angka ini). */
  onClick?: () => void;
};

export default function MetricCard({
  label,
  value,
  icon,
  tone = "primary",
  caption,
  trend,
  trendTone = "up",
  spark,
  className = "",
  size = "md",
  valueTone,
  onClick,
}: MetricCardProps) {
  const trendClass =
    trendTone === "up"
      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
      : trendTone === "down"
      ? "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400"
      : "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-300";

  const card = (
    <Card padding="md" hover={!!onClick} className={`h-full ${className}`}>
      {/* Kontainer bernama "kartu": dipakai untuk menyembunyikan ikon saat
          kartu terlalu sempit (tablet, empat kartu sebaris) — ikon 44px itu
          lebih baik dikorbankan daripada nominalnya. */}
      <div className="@container/kartu">
      <div className="flex items-start justify-between gap-3">
        {/* @container: ukuran angka dihitung dari lebar kolom ini sendiri,
            bukan dari lebar layar. Kartu yang sama bisa selebar 400px di
            monitor tapi hanya 190px di tablet (empat kartu sebaris). */}
        <div className="@container min-w-0 flex-1">
          <p className={`font-semibold uppercase tracking-wider text-(--text-caption) ${size === "lg" ? "text-sm" : "text-xs"}`}>{label}</p>
          {/* Angka TIDAK dipotong dengan "…": nominal yang terpotong
              ("Rp 39.000....") justru menyembunyikan satu-satunya informasi
              di kartu ini. Ukuran hurufnya mengecil mengikuti lebar kolom
              (cqi = 1% lebar kolom), dengan batas bawah tetap terbaca.
              Bila tetap tidak muat, angka hanya turun baris di spasi
              ("Rp" / "1.372.500.000"), tidak pernah patah di tengah digit. */}
          <p
            className={`mt-2 font-bold leading-tight tabular-nums ${valueToneClass[valueTone ?? "default"]} ${
              size === "lg" ? "text-[clamp(1.5rem,10cqi,2.25rem)]" : "text-[clamp(1.05rem,10.5cqi,1.5rem)]"
            }`}
          >
            {value}
          </p>
          {caption && <p className={`mt-1 text-(--text-caption) ${size === "lg" ? "text-sm" : "text-xs"}`}>{caption}</p>}
        </div>
        {icon && (
          <span
            className={`hidden shrink-0 items-center justify-center rounded-xl @min-[15rem]/kartu:flex ${toneClass[tone]} ${size === "lg" ? "h-14 w-14" : "h-11 w-11"}`}
          >
            {icon}
          </span>
        )}
      </div>
      </div>
      {(trend || spark) && (
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-(--border-light) pt-3">
          {trend ? (
            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${trendClass}`}>{trend}</span>
          ) : (
            <span />
          )}
          {spark && <Sparkline data={spark} color={sparkStroke[tone]} />}
        </div>
      )}
    </Card>
  );

  if (!onClick) return card;

  return (
    <button type="button" onClick={onClick} className="block h-full w-full text-left">
      {card}
    </button>
  );
}
