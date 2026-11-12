import { ShieldCheck } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { FormValidationDemo } from "@/components/demos/FormValidationDemo"

export const metadata = { title: "Validasi" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={ShieldCheck}
        title="Validasi"
        description="Tombol simpan tidak pernah mati — kolom yang kurang ditunjukkan dengan jelas."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Form" }, { label: "Validasi" }]}
      />
      <FormValidationDemo />
    </div>
  )
}
