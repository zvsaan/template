import { Shapes } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { IconsDemo } from "@/components/demos/IconsDemo"

export const metadata = { title: "Ikon" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={Shapes}
        title="Ikon"
        description="Ikon dari lucide-react — klik untuk menyalin nama komponen."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Ikon" }]}
      />
      <IconsDemo />
    </div>
  )
}
