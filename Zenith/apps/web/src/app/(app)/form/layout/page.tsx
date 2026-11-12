import { LayoutTemplate } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { FormLayoutDemo } from "@/components/demos/FormLayoutDemo"

export const metadata = { title: "Layout Form" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={LayoutTemplate}
        title="Layout Form"
        description="Susunan form satu kolom, dua kolom, dan berseksi."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Form" }, { label: "Layout Form" }]}
      />
      <FormLayoutDemo />
    </div>
  )
}
