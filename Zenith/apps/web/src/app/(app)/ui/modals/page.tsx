import { AppWindow } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { ModalsDemo } from "@/components/demos/ModalsDemo"

export const metadata = { title: "Modals" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={AppWindow}
        title="Modals"
        description="Dialog, konfirmasi, dan berbagai ukuran."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Modals" }]}
      />
      <ModalsDemo />
    </div>
  )
}
