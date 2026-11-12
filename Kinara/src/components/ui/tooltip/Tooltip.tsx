"use client";

import React, { ReactNode, useRef, useState } from "react";
import { createPortal } from "react-dom";

type Placement = "top" | "bottom" | "left" | "right";

interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  placement?: Placement;
  className?: string;
}

const JARAK = 8;

/**
 * Posisi dihitung dalam koordinat viewport (untuk `position: fixed`), bukan
 * relatif ke elemen pemicu, karena bubble-nya dirender lewat portal ke
 * document.body.
 */
function hitungPosisi(rect: DOMRect, placement: Placement) {
  switch (placement) {
    case "top":
      return { left: rect.left + rect.width / 2, top: rect.top - JARAK, transform: "translate(-50%, -100%)" };
    case "bottom":
      return { left: rect.left + rect.width / 2, top: rect.bottom + JARAK, transform: "translate(-50%, 0)" };
    case "left":
      return { left: rect.left - JARAK, top: rect.top + rect.height / 2, transform: "translate(-100%, -50%)" };
    case "right":
      return { left: rect.right + JARAK, top: rect.top + rect.height / 2, transform: "translate(0, -50%)" };
  }
}

/**
 * Bubble-nya SENGAJA dirender lewat portal ke document.body dengan
 * `position: fixed`, bukan `absolute` relatif ke elemen ini.
 *
 * Kalau `absolute`, bubble tetap dihitung sebagai bagian dari konten
 * ancestor terdekat yang punya `overflow-x-auto` (tabel di DataTable).
 * Ikon aksi (mata/edit/hapus) ada di kolom paling kanan, jadi bubble yang
 * di-center di atasnya melebar keluar batas tabel dan memunculkan
 * horizontal scroll tiap kali di-hover. Lewat portal + fixed, bubble lepas
 * total dari DOM tabel dan tidak pernah ikut dihitung sebagai scrollWidth
 * container manapun.
 */
const Tooltip: React.FC<TooltipProps> = ({ content, children, placement = "top", className = "" }) => {
  const [posisi, setPosisi] = useState<{ left: number; top: number; transform: string } | null>(null);
  const pemicuRef = useRef<HTMLSpanElement>(null);

  const tampilkan = () => {
    const rect = pemicuRef.current?.getBoundingClientRect();
    if (rect) setPosisi(hitungPosisi(rect, placement));
  };
  const sembunyikan = () => setPosisi(null);

  return (
    <span
      ref={pemicuRef}
      className={`relative inline-flex ${className}`}
      onMouseEnter={tampilkan}
      onMouseLeave={sembunyikan}
      onFocus={tampilkan}
      onBlur={sembunyikan}
    >
      {children}
      {posisi &&
        createPortal(
          <span
            role="tooltip"
            style={{ position: "fixed", left: posisi.left, top: posisi.top, transform: posisi.transform }}
            className="pointer-events-none z-[100020] whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-theme-lg dark:bg-slate-700"
          >
            {content}
          </span>,
          document.body,
        )}
    </span>
  );
};

export default Tooltip;
