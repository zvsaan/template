"use client";

import { useState } from "react";
import { Check, Palette } from "lucide-react";
import { Dropdown } from "@/components/ui/dropdown/Dropdown";
import { brandPresets, useTheme } from "@/context/ThemeContext";

/** Pemilih warna brand. Pilihan tersimpan di localStorage. */
export default function PaletteDropdown() {
  const { palette, setPalette } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        aria-label="Pilih warna brand"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((v) => !v);
        }}
        className="dropdown-toggle flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white/85 text-gray-500 transition-colors hover:border-(--color-primary) hover:bg-(--color-primary-light) hover:text-(--color-primary) dark:border-(--color-primary)/15 dark:bg-white/4 dark:text-gray-400 dark:hover:border-(--color-primary)/30 dark:hover:bg-(--color-primary)/10 dark:hover:text-(--color-primary)"
      >
        <Palette className="h-5 w-5" />
      </button>

      <Dropdown
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="absolute right-0 mt-2 w-52 max-sm:fixed max-sm:inset-x-3 max-sm:w-auto rounded-xl border border-gray-200 bg-white p-2 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark"
      >
        <p className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-(--text-caption)">Warna Brand</p>
        {brandPresets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => {
              setPalette(preset.id);
              setIsOpen(false);
            }}
            className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
          >
            <span className="h-5 w-5 rounded-full border border-black/5" style={{ backgroundColor: preset.primary }} />
            <span className="flex-1 text-left">{preset.name}</span>
            {palette.id === preset.id && <Check className="h-4 w-4 text-(--color-primary)" />}
          </button>
        ))}
      </Dropdown>
    </div>
  );
}
