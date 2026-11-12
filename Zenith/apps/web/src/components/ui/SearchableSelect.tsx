"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";

export interface SearchableSelectOption {
  value: string;
  label: string;
}

export interface SearchableSelectProps {
  label?: string;
  /** Menandai kolom wajib dengan bintang merah. Penandanya di label, bukan pesan
   *  galat, supaya pemakai tahu apa yang wajib SEBELUM menekan simpan. */
  required?: boolean;
  value?: string;
  onChange?: (val: string) => void;
  options?: SearchableSelectOption[];
  placeholder?: string;
  helperText?: string;
  error?: string;
  sizeVariant?: "sm" | "md" | "lg";
  className?: string;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({
  label,
  required,
  value = "",
  onChange,
  options = [],
  placeholder = "Pilih opsi...",
  helperText,
  error,
  sizeVariant = "md",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [highlight, setHighlight] = useState(0);
  // Dipakai aria-controls agar pembaca layar tahu daftar mana yang dikendalikan kolom ini.
  const listboxId = React.useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Panel dropdown dipasang ke <body> lewat portal, bukan sebagai anak dari field
  // ini. Kalau dipasang di tempat (absolute), panelnya ikut terpotong oleh kartu
  // pembungkusnya dan tenggelam di belakang panel ringkasan yang menempel di bawah,
  // karena elemen-elemen itu punya konteks penumpukan sendiri. Posisinya dihitung
  // dari letak tombol di layar.
  const [coords, setCoords] = useState<{ top: number; left: number; width: number } | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const place = useCallback(() => {
    const rect = fieldRef.current?.getBoundingClientRect();
    if (!rect) return;
    // Kalau ruang di bawah tidak cukup, panelnya dibalik ke atas tombol supaya
    // daftar barangnya tidak terpotong tepi layar.
    const PANEL_MAX = 280, GAP = 8;
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUp = spaceBelow < PANEL_MAX && rect.top > spaceBelow;
    setCoords({
      top: openUp ? Math.max(GAP, rect.top - PANEL_MAX - GAP) : rect.bottom + GAP,
      left: rect.left,
      width: rect.width,
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    place();
    const onScroll = () => place();
    // `true` supaya ikut mendengar scroll di dalam kartu, bukan cuma scroll halaman.
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [isOpen, place]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (containerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setIsOpen(false);
    };
    const handleEscape = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false); };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (val: string) => {
    if (onChange) onChange(val);
    setIsOpen(false);
    setSearchTerm("");
  };

  const sizeClasses = {
    sm: "h-10 text-xs px-3 rounded-xl",
    md: "h-12 text-sm px-4 rounded-xl",
    lg: "h-14 text-base px-4 rounded-2xl",
  };

  return (
    <div ref={containerRef} className={`w-full flex flex-col gap-1.5 relative ${className}`}>
      {label && (
        <span className="text-xs sm:text-sm font-bold text-slate-700 dark:text-fg-secondary select-none">
          {label}{required && <span className="ml-0.5 text-rose-500" aria-hidden="true">*</span>}
        </span>
      )}
      
      {/* Kolom ini adalah INPUT, bukan tombol. Pemakai bisa langsung mengetik untuk
          mencari tanpa membuka panel dulu — pola yang sama dengan kolom kode barang,
          supaya seluruh pilihan dari data master terasa seragam. Saat tidak sedang
          diketik, yang tampil adalah nama pilihan yang sudah dipilih. */}
      <div className="relative">
        <input
          ref={fieldRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          value={isOpen ? searchTerm : selectedOption?.label ?? ""}
          placeholder={placeholder}
          onFocus={() => {
            setIsOpen(true);
            setSearchTerm("");
            setHighlight(0);
          }}
          onChange={(e) => { setSearchTerm(e.target.value); setIsOpen(true); setHighlight(0); }}
          // Ditunda sesaat supaya klik pada daftar sempat terbaca lebih dulu.
          onBlur={() => setTimeout(() => setIsOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setIsOpen(true); setHighlight((h) => Math.min(h + 1, filteredOptions.length - 1)); return; }
            if (e.key === "ArrowUp") { e.preventDefault(); setHighlight((h) => Math.max(h - 1, 0)); return; }
            if (e.key === "Escape") { setIsOpen(false); return; }
            if (e.key === "Enter" || e.key === "Tab") {
              const picked = filteredOptions[highlight] ?? (filteredOptions.length === 1 ? filteredOptions[0] : undefined);
              if (isOpen && picked) {
                // Enter menahan kursor di kolom ini supaya pemakai sempat melihat
                // hasil pilihannya; Tab tetap melanjutkan ke isian berikutnya.
                if (e.key === "Enter") e.preventDefault();
                handleSelect(picked.value);
              }
            }
          }}
          className={`w-full ${sizeClasses[sizeVariant]} pr-10 bg-white/60 hover:bg-white/80 dark:bg-[var(--field-bg)] dark:hover:bg-[var(--field-bg)] border border-slate-200/80 dark:border-[rgba(148,163,184,0.14)] text-slate-800 dark:text-fg font-medium placeholder:text-slate-400 dark:placeholder:text-fg-muted placeholder:font-normal transition-all duration-200 focus:outline-none focus:bg-white/95 dark:focus:bg-[var(--field-bg)] focus:border-blue-600 dark:focus:border-[#3B82F6] backdrop-blur-md dark:backdrop-blur-none shadow-[0_2px_6px_rgba(0,0,0,0.02)] dark:shadow-none ${
            error ? "border-red-500" : ""
          }`}
        />
        <ChevronDown className={`pointer-events-none absolute right-3 top-1/2 w-4 h-4 -translate-y-1/2 text-slate-500 dark:text-fg-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </div>

      {/* Dropdown Container — dipasang ke <body> supaya tidak terpotong kartu induk */}
      {isOpen && mounted && coords && createPortal(
        <div
          ref={panelRef}
          id={listboxId}
          role="listbox"
          style={{ top: coords.top, left: coords.left, width: coords.width }}
          className="fixed glass-dropdown border border-slate-200/80 dark:border-line rounded-2xl shadow-xl z-[1100] p-2 flex flex-col gap-2">
          {/* List Options */}
          <div className="max-h-48 overflow-y-auto flex flex-col p-0.5">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt, index) => (
                <button
                  key={opt.value}
                  type="button"
                  tabIndex={-1}
                  // onMouseDown, bukan onClick: klik harus terbaca sebelum kolom
                  // kehilangan fokus dan menutup panelnya.
                  onMouseDown={(e) => { e.preventDefault(); handleSelect(opt.value); }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    index === highlight || opt.value === value
                      ? "bg-blue-500/10 text-blue-700 dark:bg-[rgba(59,130,246,0.10)] dark:text-[#60A5FA]"
                      : "text-slate-700 dark:text-fg-secondary hover:bg-slate-100 dark:hover:bg-surface-hover"
                  }`}
                >
                  {opt.label}
                </button>
              ))
            ) : (
              <span className="text-center py-4 text-xs font-medium text-slate-400 dark:text-fg-disabled">
                Tidak ada opsi ditemukan
              </span>
            )}
          </div>
        </div>,
        document.body
      )}

      {error ? (
        <span className="text-xs font-semibold text-red-500 dark:text-red-400">{error}</span>
      ) : helperText ? (
        <span className="text-xs font-medium text-slate-500 dark:text-fg-muted">{helperText}</span>
      ) : null}
    </div>
  );
};
