"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Modal } from "./Modal";
import { Button } from "./Button";

export interface ConfirmOptions {
  /** Judul dialog. Pendek dan berupa pertanyaan, mis. "Hapus draft?" */
  title: string;
  /** Penjelasan akibatnya. Inilah yang dibaca sebelum memutuskan. */
  message?: React.ReactNode;
  /** Label tombol pembenaran. Sebutkan kata kerjanya, jangan cuma "Ya". */
  confirmLabel?: string;
  cancelLabel?: string;
  /** "danger" untuk yang merusak (hapus), "primary" untuk yang final tapi membangun (posting). */
  tone?: "danger" | "primary";
  /** Lebar dialog. Bawaannya sempit, cukup untuk satu kalimat. Dilebarkan bila
   *  pesannya memuat rincian angka — deretan nominal yang terbungkus jadi dua
   *  baris justru lebih sulit diperiksa daripada tidak ditampilkan sama sekali. */
  size?: "sm" | "md";
}

type Permintaan = ConfirmOptions & { resolve: (jawab: boolean) => void };

const ConfirmContext = createContext<((opts: ConfirmOptions) => Promise<boolean>) | null>(null);

/** Pengganti `window.confirm` yang bentuknya mengikuti Modal aplikasi.
 *
 *  `confirm` bawaan peramban memblokir seluruh halaman, tidak bisa didandani, dan di
 *  sebagian peramban bisa dibungkam permanen oleh penggunanya — untuk keputusan sekelas
 *  hapus draft dan posting, dibungkam berarti keputusannya lewat tanpa ditanya.
 *
 *  Dipakai lewat `useConfirm()`, dan bentuk pemanggilnya sengaja dibuat semirip mungkin
 *  dengan yang lama:
 *
 *      if (!(await konfirmasi({ title: "Hapus draft?", ... }))) return
 */
export const ConfirmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [permintaan, setPermintaan] = useState<Permintaan | null>(null);
  /** Penjaga supaya penutupan lewat Escape/backdrop tidak menjawab dua kali. */
  const sudahDijawab = useRef(false);
  const tombolYaRef = useRef<HTMLButtonElement>(null);

  // Fokus diarahkan ke tombol pembenaran, seperti `confirm` bawaan: Enter
  // membenarkan, Escape membatalkan. Tanpa ini fokus jatuh ke kotak dialognya
  // sendiri (Modal mencari isian pertama, dan dialog ini tidak punya isian),
  // sehingga alur papan ketiknya putus di tengah.
  useEffect(() => {
    if (!permintaan) return;
    const id = requestAnimationFrame(() => tombolYaRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [permintaan]);

  const confirm = useCallback((opts: ConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      sudahDijawab.current = false;
      setPermintaan({ ...opts, resolve });
    });
  }, []);

  const jawab = useCallback(
    (nilai: boolean) => {
      if (sudahDijawab.current) return;
      sudahDijawab.current = true;
      permintaan?.resolve(nilai);
      setPermintaan(null);
    },
    [permintaan]
  );

  const tone = permintaan?.tone ?? "danger";

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}

      <Modal
        isOpen={permintaan !== null}
        // Escape, tombol silang, dan klik di luar semuanya berarti "batal" —
        // jangan sampai janjinya menggantung tanpa pernah dijawab.
        onClose={() => jawab(false)}
        title={permintaan?.title}
        size={permintaan?.size ?? "sm"}
        footer={
          <div className="flex items-center justify-end gap-3 w-full">
            <Button variant="ghost" onClick={() => jawab(false)}>
              {permintaan?.cancelLabel ?? "Batal"}
            </Button>
            <Button ref={tombolYaRef} variant={tone === "danger" ? "danger" : "primary"} onClick={() => jawab(true)}>
              {permintaan?.confirmLabel ?? "Ya, Lanjutkan"}
            </Button>
          </div>
        }
      >
        {/* <div>, bukan <p>. Pesannya berjenis ReactNode dan sebagian dialog —
            posting, misalnya — mengisinya dengan rincian berkotak supaya
            angkanya terlihat sekali lagi sebelum diputuskan. Elemen blok di
            dalam <p> ditutup paksa oleh peramban, dan tata letaknya berantakan
            tanpa ada galat yang muncul di mana pun. */}
        {permintaan?.message ? (
          <div className="text-sm text-slate-600 dark:text-fg-muted font-medium leading-relaxed">{permintaan.message}</div>
        ) : null}
      </Modal>
    </ConfirmContext.Provider>
  );
};

export function useConfirm() {
  const ctx = useContext(ConfirmContext);
  if (!ctx) throw new Error("useConfirm harus dipakai di dalam <ConfirmProvider>");
  return ctx;
}
