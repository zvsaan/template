import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Carousel from "@/components/ui/carousel/Carousel";

export const metadata: Metadata = { title: "Carousel" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Carousel" />
      <div className="space-y-6">
        <ComponentCard title="Single Slide (autoplay)" desc="Bisa di-drag; autoplay berhenti saat hover">
          <Carousel autoPlay slidesToShow={1}>
            {[
              { t: "Promo Akhir Tahun", c: "Diskon hingga 50% untuk semua produk", bg: "from-violet-500 to-indigo-500" },
              { t: "Fitur Baru", c: "Laporan otomatis kini tersedia", bg: "from-emerald-500 to-teal-500" },
              { t: "Webinar Gratis", c: "Belajar membangun dashboard dalam 1 jam", bg: "from-orange-500 to-rose-500" },
            ].map((s) => (
              <div key={s.t} className={`flex h-44 flex-col items-center justify-center rounded-2xl bg-linear-to-r ${s.bg} text-center text-white`}>
                <h3 className="text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-sm opacity-90">{s.c}</p>
              </div>
            ))}
          </Carousel>
        </ComponentCard>
        <ComponentCard title="Multi Slide (responsive)">
          <Carousel slidesToShow={3} gap={16}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex h-32 items-center justify-center rounded-xl border border-(--border-default) bg-(--surface-muted) font-semibold text-(--text-body)">
                Slide {i + 1}
              </div>
            ))}
          </Carousel>
        </ComponentCard>
      </div>
    </div>
  );
}
