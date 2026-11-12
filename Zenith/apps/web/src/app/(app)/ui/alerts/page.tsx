import { TriangleAlert } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { AlertsDemo } from "@/components/demos/AlertsDemo"

export const metadata = { title: "Alerts" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={TriangleAlert}
        title="Alerts"
        description="Pesan informasi, sukses, peringatan, dan galat."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Alerts" }]}
      />
      <AlertsDemo />
    </div>
  )
}
