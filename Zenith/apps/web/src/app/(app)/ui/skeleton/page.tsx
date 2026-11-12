import { Loader } from "lucide-react"

import { ListHeader } from "@/components/common/ListHeader"
import { SkeletonDemo } from "@/components/demos/SkeletonDemo"

export const metadata = { title: "Skeleton" }

export default function Page() {
  return (
    <div className="space-y-5">
      <ListHeader
        icon={Loader}
        title="Skeleton"
        description="Placeholder saat data dimuat, spinner, dan state kosong."
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "UI Elements" }, { label: "Skeleton" }]}
      />
      <SkeletonDemo />
    </div>
  )
}
