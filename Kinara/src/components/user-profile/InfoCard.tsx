import { Pencil } from "lucide-react";
import Button from "@/components/ui/button/Button";

/** Kartu berisi daftar label + nilai, dengan tombol edit di kanan atas. */
export default function InfoCard({
  title,
  fields,
  onEdit,
}: {
  title: string;
  fields: { label: string; value: string }[];
  onEdit: () => void;
}) {
  return (
    <div className="rounded-2xl border border-(--border-default) p-5 lg:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex-1">
          <h4 className="mb-6 text-lg font-semibold text-(--text-heading)">{title}</h4>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
            {fields.map((f) => (
              <div key={f.label}>
                <p className="mb-2 text-xs leading-normal text-(--text-caption)">{f.label}</p>
                <p className="text-sm font-medium text-(--text-heading)">{f.value}</p>
              </div>
            ))}
          </div>
        </div>
        <Button variant="outline" size="sm" startIcon={<Pencil className="h-4 w-4" />} onClick={onEdit}>
          Edit
        </Button>
      </div>
    </div>
  );
}
