"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Download, Plus, Save, Send } from "lucide-react";
import ComponentCard from "@/components/common/ComponentCard";
import Button from "@/components/ui/button/Button";
import ExportActionsButton, { type ExportAction } from "@/components/ui/button/ExportActionsButton";
import { useToast } from "@/components/ui/toast/ToastContext";

const exportLengkap: ExportAction[] = [
  { id: "excel", label: "Excel", description: "Data tabel dalam format .xlsx", filename: "laporan.xlsx", kind: "excel" },
  { id: "pdf", label: "PDF", description: "Dokumen siap cetak", filename: "laporan.pdf", kind: "pdf" },
  { id: "image", label: "Gambar", description: "Snapshot visual dalam format .png", filename: "grafik.png", kind: "image" },
];

const exportRingkas: ExportAction[] = [
  { id: "excel", label: "Export Excel", filename: "laporan.xlsx", kind: "excel" },
  { id: "pdf", label: "Export PDF", filename: "laporan.pdf", kind: "pdf" },
];

export default function ButtonsExample() {
  const toast = useToast();
  const [diklik, setDiklik] = useState<Record<string, boolean>>({});
  const timers = useRef<Record<string, number>>({});

  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(window.clearTimeout);
  }, []);

  const tandai = (id: string) => {
    window.clearTimeout(timers.current[id]);
    setDiklik((c) => ({ ...c, [id]: true }));
    timers.current[id] = window.setTimeout(() => setDiklik((c) => ({ ...c, [id]: false })), 1800);
  };

  const onExport = (a: ExportAction) => toast.success(`${a.filename ?? a.label} sedang disiapkan.`, "Export diproses");

  return (
    <div className="space-y-6">
      <ComponentCard title="Variants" desc="primary, soft, outline, ghost, dashed, chip">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="dashed">Dashed</Button>
          <Button variant="chip">Chip</Button>
          <Button variant="chip" active>Chip Active</Button>
        </div>
      </ComponentCard>

      <ComponentCard title="Ukuran" desc="sm, md, lg">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </ComponentCard>

      <ComponentCard title="Sudut (round)" desc="none, sm, md, lg, full">
        <div className="flex flex-wrap items-center gap-3">
          <Button round="none">none</Button>
          <Button round="sm">sm</Button>
          <Button round="md">md</Button>
          <Button round="lg">lg</Button>
          <Button round="full">full</Button>
        </div>
      </ComponentCard>

      <ComponentCard title="Dengan Ikon">
        <div className="flex flex-wrap items-center gap-3">
          <Button startIcon={<Plus className="h-4 w-4" />}>Tambah</Button>
          <Button variant="outline" endIcon={<Download className="h-4 w-4" />}>Unduh</Button>
          <Button variant="dashed" startIcon={<Plus className="h-4 w-4" />}>Tambah Item</Button>
        </div>
      </ComponentCard>

      <ComponentCard title="State" desc="enabled vs disabled">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Enabled</Button>
          <Button disabled>Disabled</Button>
          <Button variant="outline">Enabled</Button>
          <Button variant="outline" disabled>Disabled</Button>
        </div>
      </ComponentCard>

      <ComponentCard title="Efek Spesial" desc="sheen (kilau saat hover) & glow">
        <div className="flex flex-wrap items-center gap-3">
          <Button sheen>Sheen</Button>
          <Button glow>Glow</Button>
          <Button sheen glow size="lg">Sheen + Glow</Button>
        </div>
      </ComponentCard>

      <ComponentCard title="Feedback Setelah Klik" desc="State sukses sementara agar user tahu aksinya diterima">
        <div className="flex flex-wrap items-center gap-3">
          <Button
            sheen
            onClick={() => tandai("simpan")}
            startIcon={diklik.simpan ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            className={diklik.simpan ? "bg-(--color-emerald)! hover:bg-(--color-emerald-hover)!" : ""}
          >
            {diklik.simpan ? "Tersimpan" : "Simpan"}
          </Button>
          <Button
            variant="outline"
            onClick={() => tandai("kirim")}
            startIcon={diklik.kirim ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
            className={diklik.kirim ? "bg-(--color-emerald-light)! text-(--color-emerald)! ring-(--color-emerald)!" : ""}
          >
            {diklik.kirim ? "Terkirim" : "Kirim"}
          </Button>
        </div>
      </ComponentCard>

      <ComponentCard title="Export Actions" desc="3 format tampil sebagai dropdown, 2 format sebagai tombol langsung">
        <div className="flex flex-wrap items-center gap-3">
          <ExportActionsButton label="Export" variant="primary" actions={exportLengkap} onExport={onExport} />
          <ExportActionsButton variant="outline" actions={exportRingkas} onExport={onExport} />
        </div>
      </ComponentCard>
    </div>
  );
}
