"use client";

import React, { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { ModalDialog } from "@/components/ui/modal";
import { kompresGambar } from "@/lib/kompresGambar";

export type DropzoneFile = {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: "uploading" | "done" | "error";
  error?: string;
  /** Ukuran sebelum dikompres di perangkat; diisi hanya bila memang mengecil. */
  ukuranAsli?: number;
};

export type FileValidation = {
  /** ukuran maksimal per file dalam MB */
  maxSizeMB?: number;
  /** tipe MIME / ekstensi yang diizinkan, mis. ["image/png", "image/jpeg"] atau [".pdf"] */
  accept?: string[];
  /** jumlah maksimal file */
  maxFiles?: number;
};

interface DropzoneProps {
  /** ikon/gambar di tengah — bisa dikustomisasi */
  icon?: ReactNode;
  title?: string;
  description?: string;
  multiple?: boolean;
  /** Membuka kamera depan/belakang pada perangkat yang mendukungnya. */
  capture?: "user" | "environment";
  validation?: FileValidation;
  /** validator kustom: kembalikan string error atau null jika valid */
  validateFile?: (file: File) => string | null;
  showPreview?: boolean;
  disabled?: boolean;
  className?: string;
  onFilesChange?: (files: DropzoneFile[]) => void;
  onReject?: (file: File, reason: string) => void;
  /**
   * Kecilkan foto JPEG/WebP di perangkat sebelum dipakai (default: ya).
   * Lihat `kompresGambar` — inilah yang membuat unggahan dari tablet cepat.
   */
  kompres?: boolean;
}

const DefaultIcon = () => (
  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

const FileIcon = () => (
  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isImage(file: File) {
  return file.type.startsWith("image/");
}

const Dropzone: React.FC<DropzoneProps> = ({
  icon,
  title = "Tarik & lepas file di sini",
  description = "atau klik untuk memilih",
  multiple = true,
  capture,
  validation = {},
  validateFile,
  showPreview = true,
  disabled = false,
  className = "",
  onFilesChange,
  onReject,
  kompres = true,
}) => {
  const { maxSizeMB, accept, maxFiles } = validation;
  const [files, setFiles] = useState<DropzoneFile[]>([]);
  const [previewFile, setPreviewFile] = useState<DropzoneFile | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [diproses, setDiproses] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const filesRef = useRef<DropzoneFile[]>([]);
  const onFilesChangeRef = useRef(onFilesChange);

  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  useEffect(() => {
    onFilesChangeRef.current = onFilesChange;
  }, [onFilesChange]);

  useEffect(() => {
    onFilesChangeRef.current?.(files);
  }, [files]);

  useEffect(() => {
    return () => {
      filesRef.current.forEach((file) => {
        if (file.preview) URL.revokeObjectURL(file.preview);
      });
    };
  }, []);

  const validate = useCallback(
    (file: File, opsi?: { lewatiUkuran?: boolean }): string | null => {
      if (!opsi?.lewatiUkuran && maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
        return `Ukuran melebihi ${maxSizeMB}MB`;
      }
      if (accept && accept.length > 0) {
        const okType = accept.some((a) =>
          a.startsWith(".") ? file.name.toLowerCase().endsWith(a.toLowerCase()) : file.type === a || file.type.startsWith(a.replace("/*", "/"))
        );
        if (!okType) return "Tipe file tidak didukung";
      }
      if (validateFile && !opsi?.lewatiUkuran) return validateFile(file);
      return null;
    },
    [maxSizeMB, accept, validateFile]
  );

  /**
   * Dulu di sini ada animasi progres palsu: bar berjalan sampai "Selesai"
   * padahal belum ada byte yang terkirim — berkas baru dikirim saat formulir
   * disimpan. Itu menyesatkan, apalagi di koneksi lambat. Sekarang status
   * hanya mencerminkan pekerjaan yang benar-benar terjadi: berkas siap
   * setelah (bila perlu) dikompres.
   */
  const addFiles = useCallback(
    async (fileList: FileList | File[]) => {
      if (disabled) return;
      const incoming = Array.from(fileList);

      // Kuota dihitung dari yang sudah ada + yang sedang diproses, supaya
      // memilih file dua kali dengan cepat tidak melewati maxFiles.
      const sisaKuota = maxFiles ? Math.max(0, maxFiles - filesRef.current.length - diproses) : Infinity;
      const dipilih = incoming.slice(0, sisaKuota);
      incoming.slice(sisaKuota).forEach((file) => onReject?.(file, `Maksimal ${maxFiles} file`));
      if (dipilih.length === 0) return;

      setDiproses((n) => n + dipilih.length);
      try {
        const hasil = await Promise.all(
          dipilih.map(async (asli) => {
            // Jenis berkas dicek pada aslinya; ukuran dicek SETELAH dikompres —
            // foto kamera 5 MB yang menyusut jadi 400 KB tidak boleh ditolak
            // hanya karena ukuran sebelum kompresinya.
            const salahJenis = validate(new File([], asli.name, { type: asli.type }), { lewatiUkuran: true });
            if (salahJenis) return { asli, error: salahJenis };
            const file = kompres ? await kompresGambar(asli) : asli;
            const error = validate(file);
            return { asli, file, error };
          }),
        );

        const accepted: DropzoneFile[] = [];
        for (const h of hasil) {
          if (h.error || !h.file) {
            onReject?.(h.asli, h.error ?? "Berkas tidak dapat dipakai");
            continue;
          }
          accepted.push({
            id: `f_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            file: h.file,
            preview: isImage(h.file) ? URL.createObjectURL(h.file) : "",
            progress: 100,
            status: "done",
            ukuranAsli: h.file.size < h.asli.size ? h.asli.size : undefined,
          });
        }
        if (accepted.length === 0) return;
        setFiles(multiple ? [...filesRef.current, ...accepted] : accepted);
      } finally {
        setDiproses((n) => n - dipilih.length);
      }
    },
    [disabled, maxFiles, multiple, validate, onReject, kompres, diproses]
  );

  const removeFile = useCallback(
    (id: string) => {
      setPreviewFile((current) => (current?.id === id ? null : current));
      const target = filesRef.current.find((f) => f.id === id);
      if (target?.preview) URL.revokeObjectURL(target.preview);
      const next = filesRef.current.filter((f) => f.id !== id);
      setFiles(next);
    },
    []
  );

  const acceptAttr = accept?.join(",");

  return (
    <div className={className}>
      <input
        ref={inputRef}
        type="file"
        multiple={multiple}
        accept={acceptAttr}
        capture={capture}
        className="hidden"
        disabled={disabled}
        onChange={(e) => {
          if (e.target.files?.length) addFiles(e.target.files);
          e.target.value = "";
        }}
      />

      {/* Drop area */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files); }}
        className={[
          "flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer active:scale-[0.99]",
          dragOver
            ? "border-(--color-primary) bg-(--color-primary-light) scale-[1.01]"
            : "border-(--border-strong) hover:border-(--color-primary) hover:bg-(--surface-muted)",
        ].join(" ")}
      >
        <span
          className={[
            "flex h-16 w-16 items-center justify-center rounded-2xl transition-colors",
            dragOver ? "bg-(--color-primary) text-white" : "bg-(--surface-muted) text-(--color-primary)",
          ].join(" ")}
        >
          {icon || <DefaultIcon />}
        </span>
        <div>
          <p className="text-sm font-semibold text-(--text-heading)">
            {dragOver ? "Lepas file di sini!" : title}
          </p>
          <p className="mt-0.5 text-xs text-(--text-caption)">{description}</p>
        </div>
        {(maxSizeMB || accept || maxFiles) && (
          <p className="text-[10px] text-(--text-muted)">
            {accept ? accept.join(", ") : "Semua tipe"}
            {maxSizeMB ? ` • maks ${maxSizeMB}MB` : ""}
            {maxFiles ? ` • maks ${maxFiles} file` : ""}
          </p>
        )}
      </button>

      {diproses > 0 && (
        <p className="mt-3 flex items-center gap-2 text-xs text-(--text-caption)" role="status">
          <span className="h-3 w-3 animate-spin rounded-full border-2 border-(--color-primary) border-t-transparent" />
          Menyiapkan {diproses} berkas…
        </p>
      )}

      {/* File list / preview */}
      {showPreview && files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((f) => (
            <div key={f.id} className="flex items-center gap-3 rounded-xl border border-(--border-default) bg-(--surface-card) p-2.5">
              {f.preview ? (
                <button
                  type="button"
                  onClick={() => setPreviewFile(f)}
                  className="group relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-(--surface-muted) text-(--text-muted) outline-none ring-offset-2 ring-offset-(--surface-card) transition hover:ring-2 hover:ring-(--color-primary) focus:ring-2 focus:ring-(--color-primary)"
                  aria-label={`Lihat preview ${f.file.name}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.preview} alt={f.file.name} className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105" />
                </button>
              ) : (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-(--surface-muted) text-(--text-muted)">
                  <FileIcon />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium text-(--text-heading)">{f.file.name}</p>
                  <span className={`shrink-0 text-[10px] font-semibold ${f.status === "done" ? "text-emerald-500" : f.status === "error" ? "text-red-500" : "text-(--color-primary)"}`}>
                    {f.status === "done" ? "Siap" : f.status === "error" ? "Gagal" : `${Math.round(f.progress)}%`}
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-(--surface-muted)">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${f.status === "done" ? "bg-emerald-500" : f.status === "error" ? "bg-red-500" : "bg-(--color-primary)"}`}
                    style={{ width: `${f.progress}%` }}
                  />
                </div>
                <p className="mt-0.5 text-[10px] text-(--text-muted)">
                  {f.ukuranAsli ? `${formatBytes(f.ukuranAsli)} → ${formatBytes(f.file.size)} (dikecilkan)` : formatBytes(f.file.size)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeFile(f.id)}
                className="shrink-0 rounded-lg p-1.5 text-(--text-muted) transition-colors hover:bg-red-500/10 hover:text-red-500"
                aria-label="Hapus file"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
          ))}
        </div>
      )}

      <ModalDialog
        isOpen={Boolean(previewFile)}
        onClose={() => setPreviewFile(null)}
        title={previewFile?.file.name}
        description={previewFile ? `${previewFile.file.type || "Image"} - ${formatBytes(previewFile.file.size)}` : undefined}
        size="xl"
      >
        {previewFile?.preview && (
          <div className="flex max-h-[70vh] items-center justify-center rounded-xl bg-(--surface-muted) p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewFile.preview}
              alt={previewFile.file.name}
              className="max-h-[calc(70vh-1.5rem)] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
        )}
      </ModalDialog>
    </div>
  );
};

export default Dropzone;
