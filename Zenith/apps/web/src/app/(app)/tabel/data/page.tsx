import { Sheet } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { TableDataDemo } from "@/components/demos/TableDataDemo"

export const metadata = { title: "Data Table" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={Sheet}
        title="Data Table"
        description="Cari, urutkan, sembunyikan kolom, pilih baris, dan rincian per baris."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Tabel" }, { label: "Data Table" }]}
      />
      <TableDataDemo />
    </div>
  )
}
