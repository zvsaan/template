"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Plus, Search, SearchX } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export interface SelectProps {
  label?: string;
  /** Menandai kolom wajib dengan bintang merah. Penandanya di label, bukan pesan
   *  galat, supaya pemakai tahu apa yang wajib SEBELUM menekan simpan. */
  required?: boolean;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  sizeVariant?: "sm" | "md" | "lg";
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Dipanggil setiap kata pencarian berubah.
   *
   *  Diperlukan oleh daftar yang terlalu panjang untuk dikirim sekaligus —
   *  bagan akun 647 baris, misalnya. Tanpa ini pencariannya hanya menyaring
   *  yang sudah terlanjur dimuat, sehingga yang tidak ikut terkirim mustahil
   *  ditemukan betapapun tepat ketikannya. */
  onSearchChange?: (query: string) => void;
  emptyText?: string;
  /** Kalau true, ketika pencarian tidak match opsi manapun, tampilkan baris "Tambah '<query>'"
   *  yang memanggil onCreateOption untuk membuat opsi baru secara inline. */
  creatable?: boolean;
  onCreateOption?: (query: string) => void | Promise<SelectOption | null | undefined>;
  createOptionLabel?: (query: string) => string;
  /** Kalau true, klik "Tambah" langsung menutup dropdown tanpa menunggu onCreateOption selesai
   *  dan tidak otomatis memilih hasilnya — dipakai saat onCreateOption cuma memicu alur lain
   *  (mis. membuka modal terpisah) yang nanti men-set value-nya sendiri. */
  deferCreate?: boolean;
}

export const Select: React.FC<SelectProps> = ({
  label,
  required,
  options,
  value = "",
  onChange,
  error,
  helperText,
  leftIcon,
  sizeVariant = "md",
  placeholder = "Pilih salah satu",
  disabled,
  id,
  className = "",
  searchable = true,
  searchPlaceholder = "Cari...",
  onSearchChange,
  emptyText = "Tidak ada hasil ditemukan",
  creatable = false,
  onCreateOption,
  createOptionLabel,
  deferCreate = false,
}) => {
  const generatedId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  const listboxId = useId();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number } | null>(null);
  const [creating, setCreating] = useState(false);

  // The dropdown panel is teleported into document.body (see openDropdown/render below) because
  // ancestor cards use backdrop-filter, which creates a CSS stacking context a local z-index can't
  // escape — without the portal the panel renders visually behind later page content and is unclickable.
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const filterOptions = (opts: SelectOption[], q: string) => {
    if (!searchable || !q.trim()) return opts;
    const needle = q.trim().toLowerCase();
    return opts.filter((opt) => opt.label.toLowerCase().includes(needle));
  };

  const filteredOptions = useMemo(
    () => filterOptions(options, query),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [options, query, searchable]
  );

  const selectedOption = options.find((opt) => opt.value === value);

  const trimmedQuery = query.trim();
  const showCreateRow =
    creatable &&
    !!onCreateOption &&
    trimmedQuery.length > 0 &&
    !options.some((opt) => opt.label.trim().toLowerCase() === trimmedQuery.toLowerCase());

  const handleCreate = async () => {
    if (!onCreateOption || !trimmedQuery) return;
    if (deferCreate) {
      setOpen(false);
      void onCreateOption(trimmedQuery);
      return;
    }
    if (creating) return;
    setCreating(true);
    try {
      const newOption = await onCreateOption(trimmedQuery);
      if (newOption) {
        onChange?.(newOption.value);
        setOpen(false);
      }
    } finally {
      setCreating(false);
    }
  };

  const updateCoords = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({ top: rect.bottom + 8, left: rect.left, width: rect.width });
  };

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideWrapper = wrapperRef.current?.contains(target);
      const insidePanel = panelRef.current?.contains(target);
      if (!insideWrapper && !insidePanel) setOpen(false);
    };
    const handleReposition = () => updateCoords();
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("scroll", handleReposition, true);
    window.addEventListener("resize", handleReposition);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("scroll", handleReposition, true);
      window.removeEventListener("resize", handleReposition);
    };
  }, [open]);

  /** Menggulir daftar mengikuti sorotan.
   *
   *  Daftarnya dipotong pada 56 satuan tinggi, jadi baris yang tersorot bisa
   *  berada di luar pandangan — baik karena panah menurunkannya melewati batas
   *  bawah, maupun karena daftar dibuka pada nilai terpilih yang kebetulan jauh
   *  di bawah. Tanpa ini, panelnya terlihat seperti tidak menanggapi apa pun. */
  useEffect(() => {
    if (!open) return;
    const baris = listRef.current?.children[activeIndex];
    baris?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  const firstEnabledIndex = (opts: SelectOption[]) => {
    const idx = opts.findIndex((opt) => !opt.disabled);
    return idx === -1 ? 0 : idx;
  };

  /** Sorotan awal saat daftar dibuka tanpa ketikan: nilai yang SEDANG dipakai,
   *  bukan opsi teratas.
   *
   *  Enter di sini berarti "buka", dan Enter berikutnya memilih yang tersorot —
   *  jadi kalau yang tersorot selalu opsi pertama, melewati kolom yang isinya
   *  sudah benar dengan dua kali Enter diam-diam menggantinya. Pada Metode
   *  Pembayaran, "Tunai" yang sudah dipilih berubah sendiri jadi "Tempo". */
  const activeIndexAwal = (opts: SelectOption[]) => {
    const dipilih = opts.findIndex((opt) => opt.value === value && !opt.disabled);
    return dipilih === -1 ? firstEnabledIndex(opts) : dipilih;
  };

  const openDropdown = (ketikanAwal = "") => {
    if (disabled) return;
    setQuery(ketikanAwal);
    onSearchChange?.(ketikanAwal);
    setActiveIndex(ketikanAwal
      ? firstEnabledIndex(filterOptions(options, ketikanAwal))
      : activeIndexAwal(options));
    updateCoords();
    setOpen(true);
    // Fokus HARUS pindah ke dalam panel, sebab panah dan Enter ditangani di sana
    // (handleListKeyDown). Selama fokus tertinggal di tombol pemicu, yang bekerja
    // adalah handleTriggerKeyDown — dan itu cuma membuka, tidak pernah memilih.
    //
    // Daftar tanpa pencarian tidak punya kotak ketik yang bisa menampung fokus,
    // jadi <ul>-nya sendiri yang difokuskan (karena itu ia bertabIndex -1).
    requestAnimationFrame(() => {
      if (searchable) searchInputRef.current?.focus();
      else listRef.current?.focus();
    });
  };

  const handleQueryChange = (q: string) => {
    setQuery(q);
    onSearchChange?.(q);
    setActiveIndex(firstEnabledIndex(filterOptions(options, q)));
  };

  /** Memindahkan kursor ke isian berikutnya di dalam formulir yang sama.
   *
   *  Dibatasi ke formulirnya sendiri. Halaman transaksi tidak memakai <form>
   *  sungguhan, dan tanpa `[data-isian-form]` pencariannya jatuh ke seluruh
   *  halaman — kursornya bisa mendarat di menu samping, bukan di isian
   *  berikutnya.
   *
   *  Daftar sasarannya sengaja sama persis dengan lib/enter-maju.ts, termasuk
   *  pemicu DatePicker (`aria-haspopup="dialog"`) dan penyaring `offsetParent`
   *  untuk melewati isian yang sedang disembunyikan. Kalau kedua daftar ini
   *  berbeda, Enter dari dropdown melompat ke kolom yang lain daripada Enter
   *  dari kolom teks — pada formulir yang sama. */
  const majuKeIsianBerikutnya = () => {
    const pemicu = triggerRef.current;
    if (!pemicu) return;
    const wadah = pemicu.closest("form, [data-isian-form]") ?? document.body;
    const bisaFokus = Array.from(
      wadah.querySelectorAll<HTMLElement>(
        'input,select,textarea,button[role="combobox"],button[aria-haspopup="dialog"]',
      ),
    ).filter((el) => !(el as HTMLInputElement).disabled && el.tabIndex !== -1 && el.offsetParent !== null);
    const posisi = bisaFokus.indexOf(pemicu);
    const berikutnya = posisi >= 0 ? bisaFokus[posisi + 1] : undefined;
    const tujuan = berikutnya ?? pemicu;
    tujuan.focus();
    // Isian angka yang sudah ada isinya langsung tersorot, jadi mengetik
    // menimpanya alih-alih menyambung di belakang angka lama.
    if (tujuan instanceof HTMLInputElement) tujuan.select();
  };

  const commitSelection = (opt: SelectOption, majuSetelahnya = false) => {
    if (opt.disabled) return;
    onChange?.(opt.value);
    setOpen(false);
    if (!majuSetelahnya) return;
    // Enter memilih SEKALIGUS memajukan kursor, seperti kolom kode barang.
    // Ditunda satu frame karena panelnya baru benar-benar hilang setelah itu;
    // memindahkan fokus lebih awal membuatnya balik lagi ke tombol pemicu.
    requestAnimationFrame(majuKeIsianBerikutnya);
  };

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      // Panelnya ikut hilang bersama isiannya, dan kalau fokus tadi ada di
      // dalam panel ia akan terlempar ke <body> — Tab berikutnya lalu memulai
      // lagi dari awal halaman. Dikembalikan ke pemicunya supaya membatalkan
      // pilihan tidak berarti kehilangan tempat.
      triggerRef.current?.focus();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => {
        for (let i = prev + 1; i < filteredOptions.length; i++) {
          if (!filteredOptions[i].disabled) return i;
        }
        return prev;
      });
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => {
        for (let i = prev - 1; i >= 0; i--) {
          if (!filteredOptions[i].disabled) return i;
        }
        return prev;
      });
      return;
    }
    if (e.key === "Enter" || (e.key === "Tab" && !e.shiftKey)) {
      e.preventDefault();
      const opt = filteredOptions[activeIndex];
      if (opt) commitSelection(opt, true);
      else if (showCreateRow) handleCreate();
    }
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    // Daftar yang sudah terbuka ditangani sebagai daftar, bukan sebagai tombol.
    // Tanpa cabang ini, panah dan Enter di bawah akan MEMBUKA ULANG daftar yang
    // sedang terbuka — sorotannya balik ke opsi pertama dan pilihannya tidak
    // pernah jadi. Fokus memang mestinya sudah di dalam panel, tapi ia bisa
    // kembali ke sini lewat Shift+Tab atau klik, dan waktu itu tombol yang sama
    // harus tetap berarti hal yang sama.
    if (open) {
      handleListKeyDown(e);
      return;
    }

    // Enter MEMBUKA daftarnya, tidak memajukan kursor.
    //
    // Satu kolom pilihan diselesaikan begini: Enter membuka, panah atas/bawah
    // memilih, Enter sekali lagi memilih SEKALIGUS maju ke kolom berikutnya
    // (lihat commitSelection di handleListKeyDown). Tanpa itu, memilih akun
    // biaya menuntut tangan berpindah ke tetikus di tengah pengisian baris —
    // padahal justru baris rincian yang paling sering diketik berulang-ulang.
    //
    // Ongkosnya disadari: kolom yang nilainya SUDAH benar sejak awal kini perlu
    // dua kali Enter untuk dilewati — sekali membuka, sekali memilih yang sedang
    // tersorot. Itu ditukar dengan kemampuan memilih tanpa tetikus sama sekali.
    //
    // `preventDefault` tetap perlu: Enter pada tombol yang sedang fokus memicu
    // klik bawaan peramban, dan klik itu akan menutup kembali daftar yang baru
    // saja dibuka di sini.
    if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      openDropdown();
      return;
    }
    // Mengetik huruf atau angka LANGSUNG membuka daftar sekaligus menyaringnya,
    // sama seperti kolom kode barang di rincian pembelian. Tanpa ini pemakai
    // harus menekan Enter dulu untuk membuka, baru boleh mengetik — dua langkah
    // untuk satu maksud, dan itu yang membuat isian master terasa lebih lambat
    // daripada tabel rinciannya.
    if (searchable && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openDropdown(e.key);
    }
  };

  const sizeClasses = {
    sm: "h-10 text-xs px-3 rounded-xl",
    md: "h-12 text-sm px-4 rounded-xl",
    lg: "h-14 text-base px-4 rounded-2xl",
  };

  const leftPadding = leftIcon ? (sizeVariant === "sm" ? "pl-9" : "pl-12") : "";

  return (
    <div className="w-full flex flex-col gap-1.5" ref={wrapperRef}>
      {label && (
        <label htmlFor={generatedId} className="text-xs sm:text-sm font-bold text-slate-700 dark:text-fg-secondary select-none">
          {label}{required && <span className="ml-0.5 text-rose-500" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="relative w-full">
        <button
          type="button"
          id={generatedId}
          ref={triggerRef}
          disabled={disabled}
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-invalid={error ? true : undefined}
          aria-describedby={generatedId && (error || helperText) ? `${generatedId}-${error ? "error" : "help"}` : undefined}
          onClick={() => {
            if (disabled) return;
            if (open) setOpen(false);
            else openDropdown();
          }}
          onKeyDown={handleTriggerKeyDown}
          className={`w-full flex items-center ${sizeClasses[sizeVariant]} ${leftPadding} pr-10 bg-white/60 hover:bg-white/80 dark:bg-[var(--field-bg)] dark:hover:bg-[var(--field-bg)] border border-slate-200/80 dark:border-[rgba(148,163,184,0.14)] text-left transition-all duration-200 focus:outline-none focus:bg-white/95 dark:focus:bg-[var(--field-bg)] focus:border-blue-600 dark:focus:border-[#3B82F6] focus:ring-0 dark:focus:shadow-none backdrop-blur-md dark:backdrop-blur-none shadow-[0_2px_6px_rgba(0,0,0,0.02)] dark:shadow-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
            open ? "bg-white/95 dark:bg-[var(--field-bg)] border-blue-600 ring-4 ring-blue-500/10" : ""
          } ${error ? "border-red-500 focus:ring-red-500/10 focus:border-red-500" : ""} ${className}`}
        >
          {leftIcon && (
            <span className="absolute left-4 text-slate-600 dark:text-fg-muted flex items-center justify-center pointer-events-none">
              {leftIcon}
            </span>
          )}
          <span
            className={`flex-1 min-w-0 truncate font-medium ${
              selectedOption && !selectedOption.disabled ? "text-slate-800 dark:text-fg" : "text-slate-400 dark:text-fg-muted"
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </button>
        <div
          className={`absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-fg-muted flex items-center justify-center pointer-events-none transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <ChevronDown className="w-5 h-5 stroke-[2.2]" />
        </div>
      </div>
      {error ? (
        <span id={generatedId ? `${generatedId}-error` : undefined} role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">{error}</span>
      ) : helperText ? (
        <span id={generatedId ? `${generatedId}-help` : undefined} className="text-xs font-normal text-slate-500 dark:text-fg-muted">{helperText}</span>
      ) : null}

      {open &&
        coords &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            style={{ position: "fixed", top: coords.top, left: coords.left, width: coords.width }}
            className="z-[1100] rounded-2xl bg-white dark:bg-[var(--field-bg)] border border-slate-200 dark:border-[rgba(148,163,184,0.14)] shadow-lg overflow-hidden"
          >
            {searchable && (
              <div className="p-2 border-b border-slate-100 dark:border-[rgba(148,163,184,0.14)]">
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 text-slate-400 dark:text-fg-muted absolute left-3 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    onKeyDown={handleListKeyDown}
                    placeholder={searchPlaceholder}
                    className="w-full h-9 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-[var(--field-bg)] border border-slate-200/80 dark:border-[rgba(148,163,184,0.14)] text-sm text-slate-800 dark:text-fg placeholder:text-slate-400 dark:placeholder:text-fg-muted font-medium focus:outline-none focus:bg-white dark:focus:bg-[var(--field-bg)] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
                  />
                </div>
              </div>
            )}
            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              tabIndex={-1}
              onKeyDown={handleListKeyDown}
              className="max-h-56 overflow-y-auto py-1.5 px-1.5 space-y-0.5 focus:outline-none"
            >
              {filteredOptions.length === 0 && !showCreateRow ? (
                <li className="flex flex-col items-center justify-center gap-1.5 py-6 text-slate-400 dark:text-fg-muted">
                  <SearchX className="w-5 h-5" />
                  <span className="text-xs font-semibold">{emptyText}</span>
                </li>
              ) : (
                filteredOptions.map((opt, idx) => {
                  const isSelected = opt.value === value;
                  const isActive = idx === activeIndex;
                  return (
                    <li
                      key={opt.value}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={opt.disabled}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => commitSelection(opt)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                        opt.disabled
                          ? "opacity-40 cursor-not-allowed"
                          : isActive
                          ? "bg-blue-50 dark:bg-blue-500/15 text-[#0544cc] dark:text-[var(--accent-primary)]"
                          : "text-slate-700 dark:text-fg-secondary hover:bg-slate-50 dark:hover:bg-surface-hover"
                      }`}
                    >
                      {opt.icon && <span className="flex-shrink-0">{opt.icon}</span>}
                      <span className="flex-1 min-w-0 truncate">{opt.label}</span>
                      {isSelected && <Check className="w-4 h-4 flex-shrink-0 text-[#0544cc] dark:text-[var(--accent-primary)]" />}
                    </li>
                  );
                })
              )}
              {showCreateRow && (
                <li
                  role="option"
                  aria-selected={false}
                  onClick={handleCreate}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-colors text-[#0544cc] dark:text-[var(--accent-primary)] hover:bg-blue-50 dark:hover:bg-blue-500/10 border-t border-slate-100 dark:border-[rgba(148,163,184,0.14)] mt-0.5 pt-3"
                >
                  <Plus className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 min-w-0 truncate">
                    {creating ? "Menambahkan..." : createOptionLabel ? createOptionLabel(trimmedQuery) : `Tambah "${trimmedQuery}"`}
                  </span>
                </li>
              )}
            </ul>
          </div>,
          document.body
        )}
    </div>
  );
};

Select.displayName = "Select";
