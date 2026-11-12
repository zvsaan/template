"use client";

import { useTheme } from "@/context/ThemeContext";

const PELENGKAP = ["#10b981", "#f59e0b", "#0ea5e9", "#8b5cf6", "#ef4444"];

/** Warna bawaan grafik: primary & accent dari palet aktif, lalu warna pelengkap. */
export function useChartColors(colors?: string[]) {
  const { palette } = useTheme();
  return colors ?? [palette.primary, palette.accent, ...PELENGKAP];
}
