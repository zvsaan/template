import { MousePointerClick } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { ButtonsDemo } from "@/components/demos/ButtonsDemo"

export const metadata = { title: "Buttons" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={MousePointerClick}
        title="Buttons"
        description="Varian, ukuran, ikon, status memuat, dan pintasan."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Buttons" }]}
      />
      <ButtonsDemo />
    </div>
  )
}
