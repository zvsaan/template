"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import InputLabel from "@/components/ui/input/InputLabel";

type TooltipPlacement = "top" | "bottom" | "left" | "right";

export type SelectOption = {
  value: string;
  label: string;
  desc?: string;
  disabled?: boolean;
};

interface SelectProps {
  options: SelectOption[];
  /** single: string | multiple: string[] */
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  placeholder?: string;
  label?: string;
  labelInfo?: React.ReactNode;
  labelInfoPlacement?: TooltipPlacement;
  hint?: string;
  multiple?: boolean;
  searchable?: boolean;
  /** izinkan tambah opsi baru yang belum ada */
  addable?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  size?: "sm" | "md";
  maxResults?: number;
  className?: string;
  onAddOption?: (label: string) => void;
  /** Jika diisi, klik "Tambah" akan memanggil handler ini (mis. buka modal) alih-alih langsung menambah opsi */
  onAddClick?: (label: string) => void;
}

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const CheckIcon = () => (
  <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const XIcon = ({ className = "h-3.5 w-3.5" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Select: React.FC<SelectProps> = ({
  options: initialOptions,
  value,
  defaultValue,
  onChange,
  placeholder = "Pilih...",
  label,
  labelInfo,
  labelInfoPlacement,
  hint,
  multiple = false,
  searchable = false,
  addable = false,
  clearable = true,
  disabled = false,
  required = false,
  error = false,
  size = "md",
  maxResults = 50,
  className = "",
  onAddOption,
  onAddClick,
}) => {
  const [addedOptions, setAddedOptions] = useState<SelectOption[]>([]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [dropdownRect, setDropdownRect] = useState({ top: 0, left: 0, width: 0, maxHeight: 240 });
  const [internal, setInternal] = useState<string | string[]>(
    defaultValue ?? (multiple ? [] : "")
  );
  const ref = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const options = useMemo(() => {
    const initialValues = new Set(initialOptions.map((option) => option.value));
    return [
      ...addedOptions.filter((option) => !initialValues.has(option.value)),
      ...initialOptions,
    ];
  }, [addedOptions, initialOptions]);

  const current = value !== undefined ? value : internal;
  const selectedArr = multiple
    ? (current as string[])
    : current
    ? [current as string]
    : [];

  const updateDropdownPosition = useCallback(() => {
    const anchor = ref.current;
    if (!anchor || typeof window === "undefined") return;

    const rect = anchor.getBoundingClientRect();
    const gap = 6;
    const preferredHeight = 240;
    const belowSpace = window.innerHeight - rect.bottom - gap - 10;
    const aboveSpace = rect.top - gap - 10;
    const openAbove = belowSpace < 180 && aboveSpace > belowSpace;
    const maxHeight = Math.max(140, Math.min(preferredHeight, openAbove ? aboveSpace : belowSpace));

    setDropdownRect({
      top: openAbove ? Math.max(10, rect.top - maxHeight - gap) : rect.bottom + gap,
      left: Math.max(10, Math.min(rect.left, window.innerWidth - rect.width - 10)),
      width: rect.width,
      maxHeight,
    });
  }, []);

  // close on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        ref.current &&
        !ref.current.contains(target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(target)
      ) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (!open) return;

    updateDropdownPosition();
    const handler = () => updateDropdownPosition();
    window.addEventListener("resize", handler);
    window.addEventListener("scroll", handler, true);

    return () => {
      window.removeEventListener("resize", handler);
      window.removeEventListener("scroll", handler, true);
    };
  }, [open, updateDropdownPosition]);

  useEffect(() => {
    if (open && searchable) {
      window.requestAnimationFrame(() => searchRef.current?.focus());
    }
  }, [open, searchable]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const list = q
      ? options.filter(
          (o) => o.label.toLowerCase().includes(q) || o.desc?.toLowerCase().includes(q)
        )
      : options;
    return list.slice(0, maxResults);
  }, [options, search, maxResults]);

  const exactMatch = options.some((o) => o.label.toLowerCase() === search.toLowerCase().trim());
  const showAdd = addable && search.trim().length > 0 && !exactMatch;

  const commit = (next: string | string[]) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  const handleSelect = (option: SelectOption) => {
    if (option.disabled) return;
    if (multiple) {
      const arr = current as string[];
      const next = arr.includes(option.value)
        ? arr.filter((v) => v !== option.value)
        : [...arr, option.value];
      commit(next);
    } else {
      commit(option.value);
      setOpen(false);
      setSearch("");
    }
  };

  const handleAdd = () => {
    const label = search.trim();
    // Jika ada onAddClick, delegasikan (mis. buka modal) tanpa langsung menambah
    if (onAddClick) {
      onAddClick(label);
      setOpen(false);
      setSearch("");
      return;
    }
    const newOption: SelectOption = { value: `new-${Date.now()}`, label };
    setAddedOptions((prev) => [newOption, ...prev]);
    onAddOption?.(label);
    handleSelect(newOption);
    setSearch("");
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    commit(multiple ? [] : "");
  };

  const removeChip = (val: string, e: React.MouseEvent) => {
    e.stopPropagation();
    commit((current as string[]).filter((v) => v !== val));
  };

  const labelOf = (val: string) => options.find((o) => o.value === val)?.label ?? val;
  const hasValue = selectedArr.length > 0;
  const heightCls = size === "sm" ? "min-h-9 text-xs" : "min-h-11 text-sm";
  const listMaxHeight = Math.max(96, dropdownRect.maxHeight - (searchable ? 54 : 8));
  const dropdown = open && typeof document !== "undefined"
    ? createPortal(
        <div
          ref={dropdownRef}
          className="fixed z-[100010] overflow-hidden rounded-xl border border-gray-200 bg-(--surface-popover) shadow-theme-xl dark:border-brand-500/25"
          style={{ top: dropdownRect.top, left: dropdownRect.left, width: dropdownRect.width, maxHeight: dropdownRect.maxHeight }}
        >
          {searchable && (
            <div className="border-b border-(--border-light) p-2">
              <input
                ref={searchRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  // Enter: tambahkan teks yang diketik (bila boleh & belum ada),
                  // atau pilih hasil bila tinggal satu. preventDefault supaya
                  // tidak ikut mengirim <form> pembungkusnya.
                  if (e.key !== "Enter") return;
                  e.preventDefault();
                  if (showAdd) handleAdd();
                  else if (filtered.length === 1) handleSelect(filtered[0]);
                }}
                placeholder={addable ? "Cari atau ketik nama baru..." : "Cari..."}
                className="h-9 w-full rounded-lg border border-gray-200 bg-white/70 px-3 text-sm text-(--text-heading) outline-none transition placeholder:text-gray-400 focus:border-(--color-primary) focus:ring-3 focus:ring-(--color-primary)/15 dark:border-brand-500/25 dark:bg-white/[0.04] dark:placeholder:text-white/30 dark:focus:border-(--color-primary)"
              />
            </div>
          )}
          <div className="overflow-y-auto py-1" style={{ maxHeight: listMaxHeight }}>
            {filtered.length === 0 && !showAdd && (
              <p className="px-4 py-6 text-center text-xs text-(--text-muted)">
                {addable ? "Data belum tersedia. Ketik nama untuk menambah data baru." : "Tidak ada hasil"}
              </p>
            )}
            {showAdd && (
              <button
                type="button"
                onClick={handleAdd}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-(--color-primary) hover:bg-(--surface-muted)"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                Tambah &quot;{search.trim()}&quot;
              </button>
            )}
            {filtered.map((option) => {
              const isSelected = selectedArr.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  disabled={option.disabled}
                  onClick={() => handleSelect(option)}
                  className={[
                    "flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm transition-colors",
                    option.disabled ? "cursor-not-allowed opacity-50" : "hover:bg-(--surface-muted)",
                    isSelected ? "bg-(--color-primary-light) text-(--color-primary) font-medium" : "text-(--text-body)",
                  ].join(" ")}
                >
                  <div className="min-w-0">
                    <p className="truncate" title={option.label}>{option.label}</p>
                    {option.desc && <p className="truncate text-[10px] text-(--text-muted)">{option.desc}</p>}
                  </div>
                  {isSelected && <CheckIcon />}
                </button>
              );
            })}
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <div className={`${open ? "relative z-[60]" : ""} ${className}`} ref={ref}>
      {label && (
        <InputLabel
          label={label}
          required={required}
          tooltip={labelInfo}
          tooltipPlacement={labelInfoPlacement}
        />
      )}
      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => !disabled && setOpen((o) => !o)}
          className={[
            "flex w-full items-center justify-between gap-2 rounded-lg border bg-white/70 px-3 py-2 shadow-theme-xs transition dark:bg-white/[0.04]",
            heightCls,
            disabled ? "cursor-not-allowed bg-(--color-disabled-bg)" : "",
            error
              ? "border-(--color-error,#ef4444) dark:border-rose-500/60"
              : open
              ? "border-(--color-primary) ring-3 ring-(--color-primary)/15 dark:border-(--color-primary) dark:ring-(--color-primary)/15"
              : "border-gray-200 hover:border-(--color-primary) dark:border-brand-500/25 dark:hover:border-(--color-primary)",
          ].join(" ")}
        >
          <div className="flex flex-1 flex-wrap items-center gap-1.5 overflow-hidden text-left">
            {!hasValue && <span className="text-(--text-muted)">{placeholder}</span>}
            {multiple
              ? (current as string[]).map((val) => (
                  <span
                    key={val}
                    className="inline-flex items-center gap-1 rounded-full bg-(--color-primary-light) px-2 py-0.5 text-xs font-medium text-(--color-primary)"
                  >
                    {labelOf(val)}
                    <span onClick={(e) => removeChip(val, e)} className="cursor-pointer hover:opacity-70">
                      <XIcon className="h-3 w-3" />
                    </span>
                  </span>
                ))
              : hasValue && <span className="truncate text-(--text-heading)" title={labelOf(selectedArr[0])}>{labelOf(selectedArr[0])}</span>}
          </div>
          <div className="flex items-center gap-1 text-(--text-muted)">
            {clearable && hasValue && !disabled && (
              <span onClick={handleClear} className="cursor-pointer hover:text-(--text-body)">
                <XIcon />
              </span>
            )}
            <ChevronIcon open={open} />
          </div>
        </button>

        {dropdown}
      </div>
      {hint && <p className={`mt-1.5 text-xs ${error ? "text-(--color-error,#ef4444)" : "text-(--text-caption)"}`}>{hint}</p>}
    </div>
  );
};

export default Select;
