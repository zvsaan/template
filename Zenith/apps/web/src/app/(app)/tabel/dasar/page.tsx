import { Table2 } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { TableBasicDemo } from "@/components/demos/TableBasicDemo"

export const metadata = { title: "Tabel Dasar" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={Table2}
        title="Tabel Dasar"
        description="Tabel sederhana: bergaris, ringkas, dan dengan avatar."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Tabel" }, { label: "Tabel Dasar" }]}
      />
      <TableBasicDemo />
    </div>
  )
}
