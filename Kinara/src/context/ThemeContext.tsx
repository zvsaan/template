"use client";

import type React from "react";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

export type BrandPreset = {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
};

export const brandPresets: BrandPreset[] = [
  { id: "merah", name: "Merah", primary: "#ED1C24", secondary: "#C8102E", accent: "#FF4D55" },
  { id: "biru", name: "Biru", primary: "#2563EB", secondary: "#1D4ED8", accent: "#06B6D4" },
  { id: "hijau", name: "Hijau", primary: "#059669", secondary: "#047857", accent: "#10B981" },
  { id: "ungu", name: "Ungu", primary: "#7C3AED", secondary: "#6D28D9", accent: "#A78BFA" },
  { id: "oranye", name: "Oranye", primary: "#EA580C", secondary: "#C2410C", accent: "#F59E0B" },
];

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
  palette: BrandPreset;
  setPalette: (id: string) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_KEY = "theme";
const PALETTE_KEY = "palette";

function hexToRgb(hex: string) {
  const int = parseInt(hex.replace("#", ""), 16);
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
}

function hexToRgba(hex: string, alpha: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Menggelapkan (pct negatif) atau menerangkan (pct positif) sebuah warna. */
function shade(hex: string, pct: number) {
  const { r, g, b } = hexToRgb(hex);
  const f = pct / 100;
  const adj = (c: number) => Math.round(Math.max(0, Math.min(255, f < 0 ? c * (1 + f) : c + (255 - c) * f)));
  return `#${[r, g, b].map((c) => adj(c).toString(16).padStart(2, "0")).join("")}`;
}

/** Menulis palet ke CSS variable di :root, sehingga semua komponen ikut berubah. */
function applyPalette(p: BrandPreset) {
  const root = document.documentElement.style;
  root.setProperty("--color-primary", p.primary);
  root.setProperty("--color-primary-hover", shade(p.primary, -8));
  root.setProperty("--color-primary-light", hexToRgba(p.primary, 0.12));
  root.setProperty("--color-secondary", p.secondary);
  root.setProperty("--color-secondary-hover", shade(p.secondary, -8));
  root.setProperty("--color-secondary-light", hexToRgba(p.secondary, 0.14));
  root.setProperty("--color-accent", p.accent);
  root.setProperty("--color-accent-hover", shade(p.accent, -8));
  root.setProperty("--color-accent-light", hexToRgba(p.accent, 0.14));
  root.setProperty("--focus-ring", `0 0 0 4px ${hexToRgba(p.primary, 0.18)}`);
  root.setProperty("--shadow-focus-ring", `0px 0px 0px 4px ${hexToRgba(p.primary, 0.18)}`);
  root.setProperty("--glow-primary", `0 0 16px ${hexToRgba(p.primary, 0.28)}`);
  root.setProperty("--glow-primary-lg", `0 0 28px ${hexToRgba(p.primary, 0.34)}`);
  root.setProperty("--glow-accent", `0 0 16px ${hexToRgba(p.accent, 0.4)}`);
  document.documentElement.setAttribute("data-palette", p.id);
}

const presetById = (id: string | null) =>
  brandPresets.find((p) => p.id === id) ??
  brandPresets.find((p) => p.id === siteConfig.defaultPalette) ??
  brandPresets[0];

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [palette, setPaletteState] = useState<BrandPreset>(() => presetById(null));
  const [isReady, setIsReady] = useState(false);

  // Preferensi tersimpan baru bisa dibaca setelah mount (localStorage tidak ada
  // di server). Ditunda satu tick agar tidak memicu render berantai di effect.
  useEffect(() => {
    const id = window.setTimeout(() => {
      setTheme(window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light");
      setPaletteState(presetById(window.localStorage.getItem(PALETTE_KEY)));
      setIsReady(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    window.localStorage.setItem(THEME_KEY, theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [isReady, theme]);

  useEffect(() => {
    if (!isReady) return;
    window.localStorage.setItem(PALETTE_KEY, palette.id);
    applyPalette(palette);
  }, [isReady, palette]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const setPalette = useCallback((id: string) => {
    setPaletteState(presetById(id));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, palette, setPalette }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
