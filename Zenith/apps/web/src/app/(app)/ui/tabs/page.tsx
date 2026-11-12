import { PanelTop } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { TabsDemo } from "@/components/demos/TabsDemo"

export const metadata = { title: "Tabs" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={PanelTop}
        title="Tabs"
        description="Tab konten dan accordion."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Tabs" }]}
      />
      <TabsDemo />
    </div>
  )
}
