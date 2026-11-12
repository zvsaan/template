import { SquareStack } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { CardsDemo } from "@/components/demos/CardsDemo"

export const metadata = { title: "Cards" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={SquareStack}
        title="Cards"
        description="Kartu konten, statistik, dan grafik."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Cards" }]}
      />
      <CardsDemo />
    </div>
  )
}
