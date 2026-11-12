import { PenLine } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { FormEditorDemo } from "@/components/demos/FormEditorDemo"

export const metadata = { title: "Editor" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={PenLine}
        title="Editor"
        description="Rich text editor (Tiptap) dan editor Markdown."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Form" }, { label: "Editor" }]}
      />
      <FormEditorDemo />
    </div>
  )
}
