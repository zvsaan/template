import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Accordion from "@/components/ui/accordion/Accordion";

export const metadata: Metadata = { title: "Accordion" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Accordion" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <ComponentCard title="Single" desc="Hanya satu item terbuka dalam satu waktu">
          <Accordion
            items={[
              { value: "1", title: "Apa itu template ini?", content: "Template dashboard admin siap pakai berbasis Next.js dan Tailwind CSS." },
              { value: "2", title: "Bagaimana mengganti warna brand?", content: "Ubah preset di ThemeContext atau pilih warna lewat ikon palet di header." },
              { value: "3", title: "Apakah mendukung dark mode?", content: "Ya, semua komponen memakai design token sehingga otomatis menyesuaikan." },
            ]}
          />
        </ComponentCard>
        <ComponentCard title="Multiple" desc="Beberapa item bisa terbuka bersamaan">
          <Accordion
            type="multiple"
            defaultOpen={["a"]}
            items={[
              { value: "a", title: "Fitur", content: "Dashboard, kalender, profil, formulir, tabel, grafik, dan elemen UI." },
              { value: "b", title: "Teknologi", content: "Next.js App Router, React, TypeScript, Tailwind CSS v4." },
              { value: "c", title: "Item nonaktif", content: "Konten ini tidak bisa dibuka.", disabled: true },
            ]}
          />
        </ComponentCard>
      </div>
    </div>
  );
}
