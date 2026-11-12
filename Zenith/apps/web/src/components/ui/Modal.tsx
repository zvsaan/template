"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  closeOnBackdropClick?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  footer,
  size = "md",
  closeOnBackdropClick = true,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const subtitleId = useId();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen || !mounted) return;
    const previousOverflow = document.body.style.overflow;
    let focusFrame = 0;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      focusFrame = requestAnimationFrame(() => {
        // Kursor diarahkan ke ISIAN pertama, bukan ke elemen bisa-fokus pertama.
        // Sebelumnya tidak dibedakan, sehingga yang kena fokus selalu tombol
        // tutup di pojok — ia memang berdiri lebih dulu di dalam DOM. Akibatnya
        // membuka formulir lewat Ctrl+N tetap harus dilanjutkan dengan mengklik
        // kotak pertama, dan pintasannya kehilangan setengah gunanya.
        const badan = bodyRef.current;
        const ditandai = badan?.querySelector<HTMLElement>("[data-fokus-awal]");
        const isianPertama = badan?.querySelector<HTMLElement>(
          // `button[role="combobox"]` ikut dihitung karena dropdown di aplikasi
          // ini bukan <select> bawaan, melainkan tombol yang membuka daftar.
          'input:not([disabled]), textarea:not([disabled]), select:not([disabled]), button[role="combobox"]:not([disabled])'
        );
        const sasaran = ditandai ?? isianPertama ?? dialogRef.current;
        sasaran?.focus();
        if (sasaran instanceof HTMLInputElement) sasaran.select();
      });
    }

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, mounted]);

  if (!isOpen || !mounted) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[95vw] h-[90vh]",
  };

  return createPortal(
    <div className="no-print fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/45"
        onClick={closeOnBackdropClick ? onClose : undefined}
      />

      {/* Modal Card */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={subtitle ? subtitleId : undefined}
        tabIndex={-1}
        className={`relative z-10 flex max-h-[calc(100dvh-2rem)] w-full flex-col rounded-2xl border border-slate-200 bg-white dark:border-line dark:bg-surface p-5 shadow-xl outline-none sm:max-h-[calc(100dvh-3rem)] sm:p-6 ${sizeClasses[size]}`}
      >
        {/* Header */}
        {(title || subtitle) && (
          <div className="flex items-start justify-between pb-4 border-b border-slate-200/60 dark:border-line mb-5 gap-4">
            <div>
              {title && typeof title === "string" ? (
                <h3 id={titleId} className="text-lg sm:text-xl font-bold text-slate-800 dark:text-fg tracking-tight">{title}</h3>
              ) : (
                title
              )}
              {subtitle && typeof subtitle === "string" ? (
                <p id={subtitleId} className="text-sm text-slate-600 dark:text-fg-muted font-normal mt-1">{subtitle}</p>
              ) : (
                subtitle
              )}
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-slate-100/80 dark:bg-surface-hover hover:bg-slate-200/80 dark:hover:bg-surface-hover text-slate-600 dark:text-fg-secondary flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
              aria-label="Tutup modal"
            >
              <X className="w-5 h-5 stroke-[2.2]" />
            </button>
          </div>
        )}

        {/* Content Body */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto overscroll-contain pr-1">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="pt-5 mt-5 border-t border-slate-200/60 dark:border-line flex items-center justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
