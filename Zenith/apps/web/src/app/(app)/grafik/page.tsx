import { BarChart3 } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { ChartsDemo } from "@/components/demos/ChartsDemo"

export const metadata = { title: "Grafik" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={BarChart3}
        title="Grafik"
        description="Area, garis, batang, kombinasi, lingkaran, dan progres (Recharts)."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Komponen" }, { label: "Grafik" }]}
      />
      <ChartsDemo />
    </div>
  )
}
