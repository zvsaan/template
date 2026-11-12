import { TextCursorInput } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { FormInputDemo } from "@/components/demos/FormInputDemo"

export const metadata = { title: "Input Dasar" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={TextCursorInput}
        title="Input Dasar"
        description="Isian teks, pilihan, centang, dan tombol geser."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Form" }, { label: "Input Dasar" }]}
      />
      <FormInputDemo />
    </div>
  )
}
