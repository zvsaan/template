"use client";

import { useState } from "react";
import { Calendar, MessageSquare, Plus } from "lucide-react";
import { AvatarGroup } from "@/components/ui/avatar/Avatar";
import Badge from "@/components/ui/badge/Badge";
import Button from "@/components/ui/button/Button";
import DatePicker from "@/components/ui/datepicker/DatePicker";
import TextInput from "@/components/ui/input/TextInput";
import Textarea from "@/components/ui/input/Textarea";
import { ModalDialog } from "@/components/ui/modal";
import { Progress } from "@/components/ui/progress/Progress";
import Select from "@/components/ui/select/Select";
import Tabs from "@/components/ui/tabs/Tabs";
import { useToast } from "@/components/ui/toast/ToastContext";
import { kolomTugas, tugasAwal, type PrioritasTugas, type StatusTugas, type Tugas } from "@/data/tasks";
import { formatTanggal } from "@/lib/format";

const warnaPrioritas: Record<PrioritasTugas, "error" | "warning" | "success"> = { Tinggi: "error", Sedang: "warning", Rendah: "success" };
const garisPrioritas: Record<PrioritasTugas, string> = { Tinggi: "border-t-red-500", Sedang: "border-t-amber-500", Rendah: "border-t-emerald-500" };

const pad = (n: number) => String(n).padStart(2, "0");
const keTanggal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

type FormTugas = { judul: string; deskripsi: string; prioritas: PrioritasTugas; label: string; tenggat: string; status: StatusTugas };
const formKosong = (status: StatusTugas): FormTugas => ({ judul: "", deskripsi: "", prioritas: "Sedang", label: "Umum", tenggat: "2026-11-05", status });

/** Papan Kanban: drag & drop kartu antar kolom (HTML5 DnD), filter prioritas, tambah tugas. */
export default function KanbanBoard() {
  const toast = useToast();
  const [tugas, setTugas] = useState<Tugas[]>(tugasAwal);
  const [filter, setFilter] = useState("semua");
  const [diseret, setDiseret] = useState<string | null>(null);
  const [kolomAktif, setKolomAktif] = useState<StatusTugas | null>(null);
  const [form, setForm] = useState<FormTugas | null>(null);

  const terlihat = filter === "semua" ? tugas : tugas.filter((t) => t.prioritas === filter);

  const pindah = (id: string, status: StatusTugas) => {
    setTugas((list) => list.map((t) => (t.id === id ? { ...t, status, progres: status === "done" ? 100 : t.progres } : t)));
  };

  const simpan = () => {
    if (!form?.judul.trim()) return;
    setTugas((list) => [...list, { ...form, id: `t-${Date.now()}`, progres: 0, komentar: 0, anggota: ["Raka Pradana"] }]);
    toast.success("Tugas ditambahkan");
    setForm(null);
  };

  return (
    <div className="rounded-2xl border border-(--border-default) bg-(--surface-card)">
      <div className="flex flex-col gap-4 border-b border-(--border-light) p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          variant="pill"
          items={[
            { value: "semua", label: "Semua", badge: tugas.length },
            ...(["Tinggi", "Sedang", "Rendah"] as PrioritasTugas[]).map((p) => ({ value: p, label: p, badge: tugas.filter((t) => t.prioritas === p).length })),
          ]}
          value={filter}
          onChange={setFilter}
        />
        <Button startIcon={<Plus className="h-4 w-4" />} onClick={() => setForm(formKosong("todo"))}>
          Tambah Tugas
        </Button>
      </div>

      <div className="grid grid-cols-1 divide-y divide-(--border-light) md:grid-cols-2 md:divide-y-0 xl:grid-cols-4 xl:divide-x">
        {kolomTugas.map((kolom) => {
          const isi = terlihat.filter((t) => t.status === kolom.id);
          return (
            <div
              key={kolom.id}
              onDragOver={(e) => {
                e.preventDefault();
                setKolomAktif(kolom.id);
              }}
              onDragLeave={() => setKolomAktif(null)}
              onDrop={() => {
                if (diseret) pindah(diseret, kolom.id);
                setDiseret(null);
                setKolomAktif(null);
              }}
              className={`min-h-96 p-4 transition-colors ${kolomAktif === kolom.id ? "bg-(--color-primary-light)" : ""}`}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-(--text-heading)">{kolom.judul}</h3>
                  <Badge size="sm" color="neutral">{isi.length}</Badge>
                </div>
                <button onClick={() => setForm(formKosong(kolom.id))} className="rounded-lg p-1 text-(--text-caption) hover:bg-(--surface-muted) hover:text-(--color-primary)" aria-label={`Tambah ke ${kolom.judul}`}>
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                {isi.map((t) => (
                  <div
                    key={t.id}
                    draggable
                    onDragStart={() => setDiseret(t.id)}
                    onDragEnd={() => setDiseret(null)}
                    className={`cursor-grab rounded-xl border border-t-[3px] border-(--border-default) bg-(--surface-card) p-4 shadow-theme-xs transition-all hover:shadow-theme-md active:cursor-grabbing ${garisPrioritas[t.prioritas]} ${
                      diseret === t.id ? "rotate-2 opacity-50" : ""
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <Badge size="sm" variant="light" color="neutral">{t.label}</Badge>
                      <Badge size="sm" variant="light" color={warnaPrioritas[t.prioritas]}>{t.prioritas}</Badge>
                    </div>
                    <p className="font-medium text-(--text-heading)">{t.judul}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-(--text-caption)">{t.deskripsi}</p>
                    {t.progres > 0 && (
                      <div className="mt-3 flex items-center gap-2">
                        <Progress value={t.progres} size="sm" color={t.progres === 100 ? "emerald" : "primary"} className="flex-1" />
                        <span className="text-xs tabular-nums text-(--text-caption)">{t.progres}%</span>
                      </div>
                    )}
                    <div className="mt-3 flex items-center justify-between border-t border-(--border-light) pt-3">
                      <div className="flex items-center gap-3 text-xs text-(--text-caption)">
                        <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{formatTanggal(t.tenggat).replace(/ \d{4}$/, "")}</span>
                        <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" />{t.komentar}</span>
                      </div>
                      <AvatarGroup size="xs" max={3} avatars={t.anggota.map((name) => ({ name }))} />
                    </div>
                  </div>
                ))}
                {isi.length === 0 && (
                  <div className="rounded-xl border border-dashed border-(--border-strong) p-6 text-center text-xs text-(--text-caption)">Seret kartu ke sini</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <ModalDialog
        isOpen={form !== null}
        onClose={() => setForm(null)}
        title="Tambah Tugas"
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" size="sm" onClick={() => setForm(null)}>Batal</Button>
            <Button size="sm" onClick={simpan}>Simpan</Button>
          </div>
        }
      >
        {form && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <TextInput label="Judul" value={form.judul} onChange={(judul) => setForm({ ...form, judul })} placeholder="Judul tugas" required />
            </div>
            <div className="md:col-span-2">
              <Textarea label="Deskripsi" value={form.deskripsi} onChange={(deskripsi) => setForm({ ...form, deskripsi })} rows={3} />
            </div>
            <Select label="Kolom" options={kolomTugas.map((k) => ({ value: k.id, label: k.judul }))} value={form.status} onChange={(v) => setForm({ ...form, status: v as StatusTugas })} />
            <Select label="Prioritas" options={["Tinggi", "Sedang", "Rendah"].map((p) => ({ value: p, label: p }))} value={form.prioritas} onChange={(v) => setForm({ ...form, prioritas: v as PrioritasTugas })} />
            <Select label="Label" options={["Umum", "Sales", "Inventori", "Keuangan", "Pengiriman", "Marketing"].map((l) => ({ value: l, label: l }))} value={form.label} onChange={(v) => setForm({ ...form, label: v as string })} />
            <DatePicker mode="single" label="Tenggat" onChange={(v) => v instanceof Date && setForm({ ...form, tenggat: keTanggal(v) })} />
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
