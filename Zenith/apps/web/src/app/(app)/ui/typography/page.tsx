import { Type } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { TypographyDemo } from "@/components/demos/TypographyDemo"

export const metadata = { title: "Typography" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={Type}
        title="Typography"
        description="Skala judul, teks, dan elemen inline."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Typography" }]}
      />
      <TypographyDemo />
    </div>
  )
}
