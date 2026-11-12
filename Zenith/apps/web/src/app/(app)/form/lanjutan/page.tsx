import { SlidersHorizontal } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { FormAdvancedDemo } from "@/components/demos/FormAdvancedDemo"

export const metadata = { title: "Input Lanjutan" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={SlidersHorizontal}
        title="Input Lanjutan"
        description="Tanggal, waktu, tag, multi-pilihan, warna, mask, dan unggah berkas."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Form" }, { label: "Input Lanjutan" }]}
      />
      <FormAdvancedDemo />
    </div>
  )
}
