"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import Button from "@/components/ui/button/Button";
import DatePicker from "@/components/ui/datepicker/DatePicker";
import TextInput from "@/components/ui/input/TextInput";
import RadioGroup from "@/components/ui/input/RadioGroup";
import { ModalDialog } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast/ToastContext";
import { agendaAwal, type Agenda, type WarnaAgenda } from "@/data/events";

const NAMA_HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

const warnaKelas: Record<WarnaAgenda, string> = {
  primary: "bg-(--color-primary-light) text-(--color-primary) border-l-(--color-primary)",
  success: "bg-emerald-50 text-emerald-700 border-l-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300",
  warning: "bg-amber-50 text-amber-700 border-l-amber-500 dark:bg-amber-500/15 dark:text-amber-300",
  danger: "bg-red-50 text-red-700 border-l-red-500 dark:bg-red-500/15 dark:text-red-300",
};

const opsiWarna = [
  { value: "primary", label: "Utama" },
  { value: "success", label: "Sukses" },
  { value: "warning", label: "Peringatan" },
  { value: "danger", label: "Penting" },
];

const pad = (n: number) => String(n).padStart(2, "0");
const keyTanggal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dariKey = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const awalBulanIni = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
};

/** Kalender bulanan sederhana: navigasi bulan, klik tanggal untuk menambah agenda, klik agenda untuk mengubah. */
export default function Calendar() {
  const toast = useToast();
  const [bulan, setBulan] = useState(awalBulanIni);
  const [agenda, setAgenda] = useState<Agenda[]>(agendaAwal);
  const [form, setForm] = useState<{ id?: string; judul: string; tanggal: string; warna: WarnaAgenda } | null>(null);

  const hariIni = keyTanggal(new Date());

  // 6 minggu x 7 hari, dimulai dari hari Minggu sebelum tanggal 1.
  const sel = useMemo(() => {
    const mulai = new Date(bulan);
    mulai.setDate(1 - bulan.getDay());
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(mulai);
      d.setDate(mulai.getDate() + i);
      return d;
    });
  }, [bulan]);

  const agendaPerTanggal = useMemo(() => {
    const map = new Map<string, Agenda[]>();
    agenda.forEach((a) => map.set(a.tanggal, [...(map.get(a.tanggal) ?? []), a]));
    return map;
  }, [agenda]);

  const geserBulan = (n: number) => setBulan((b) => new Date(b.getFullYear(), b.getMonth() + n, 1));

  const simpan = () => {
    if (!form || !form.judul.trim()) return;
    if (form.id) {
      setAgenda((list) => list.map((a) => (a.id === form.id ? { ...a, ...form, id: a.id } : a)));
      toast.success("Agenda diperbarui");
    } else {
      setAgenda((list) => [...list, { ...form, id: crypto.randomUUID() }]);
      toast.success("Agenda ditambahkan");
    }
    setForm(null);
  };

  const hapus = () => {
    if (!form?.id) return;
    setAgenda((list) => list.filter((a) => a.id !== form.id));
    toast.success("Agenda dihapus");
    setForm(null);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--border-light) p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => geserBulan(-1)} aria-label="Bulan sebelumnya">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => geserBulan(1)} aria-label="Bulan berikutnya">
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setBulan(awalBulanIni())}>
            Hari ini
          </Button>
        </div>
        <h2 className="text-lg font-semibold capitalize text-(--text-heading)">
          {bulan.toLocaleDateString("id-ID", { month: "long", year: "numeric" })}
        </h2>
        <Button size="sm" startIcon={<Plus className="h-4 w-4" />} onClick={() => setForm({ judul: "", tanggal: hariIni, warna: "primary" })}>
          Tambah Agenda
        </Button>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-175">
          <div className="grid grid-cols-7 border-b border-(--border-light)">
            {NAMA_HARI.map((h) => (
              <div key={h} className="py-3 text-center text-xs font-semibold uppercase text-(--text-caption)">
                {h}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {sel.map((d) => {
              const key = keyTanggal(d);
              const diLuarBulan = d.getMonth() !== bulan.getMonth();
              return (
                <div
                  key={key}
                  onClick={() => setForm({ judul: "", tanggal: key, warna: "primary" })}
                  className={`min-h-28 cursor-pointer border-b border-r border-(--border-light) p-2 transition-colors hover:bg-(--surface-muted) ${
                    diLuarBulan ? "bg-gray-50/60 dark:bg-white/2" : ""
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                      key === hariIni
                        ? "bg-(--color-primary) font-semibold text-white"
                        : diLuarBulan
                          ? "text-(--text-muted)"
                          : "text-(--text-body)"
                    }`}
                  >
                    {d.getDate()}
                  </span>
                  <div className="mt-1 space-y-1">
                    {agendaPerTanggal.get(key)?.map((a) => (
                      <button
                        key={a.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setForm(a);
                        }}
                        className={`block w-full truncate rounded-md border-l-[3px] px-2 py-1 text-left text-xs font-medium ${warnaKelas[a.warna]}`}
                      >
                        {a.judul}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ModalDialog
        isOpen={form !== null}
        onClose={() => setForm(null)}
        title={form?.id ? "Ubah Agenda" : "Tambah Agenda"}
        description="Agenda hanya tersimpan di memori (data dummy)."
        size="sm"
        footer={
          <div className="flex justify-between gap-3">
            {form?.id ? (
              <Button variant="ghost" size="sm" onClick={hapus}>Hapus</Button>
            ) : (
              <span />
            )}
            <div className="flex gap-3">
              <Button variant="outline" size="sm" onClick={() => setForm(null)}>Batal</Button>
              <Button size="sm" onClick={simpan}>Simpan</Button>
            </div>
          </div>
        }
      >
        {form && (
          <div className="space-y-4">
            <TextInput label="Judul" value={form.judul} onChange={(judul) => setForm({ ...form, judul })} placeholder="Judul agenda" />
            <DatePicker
              mode="single"
              label="Tanggal"
              value={dariKey(form.tanggal)}
              onChange={(v) => v instanceof Date && setForm({ ...form, tanggal: keyTanggal(v) })}
            />
            <RadioGroup
              direction="horizontal"
              value={form.warna}
              onChange={(v) => setForm({ ...form, warna: v as WarnaAgenda })}
              options={opsiWarna}
            />
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
