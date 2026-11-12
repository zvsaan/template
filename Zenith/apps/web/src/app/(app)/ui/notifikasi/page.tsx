import { BellRing } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { NotificationsDemo } from "@/components/demos/NotificationsDemo"

export const metadata = { title: "Notifikasi" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={BellRing}
        title="Notifikasi"
        description="Toast, badge, dan tooltip."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Notifikasi" }]}
      />
      <NotificationsDemo />
    </div>
  )
}
