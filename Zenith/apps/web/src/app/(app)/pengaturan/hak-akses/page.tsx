import { RoleMatrix } from "@/components/settings/RoleMatrix"
import { listRoles } from "@/services/users"

export const metadata = { title: "Hak Akses" }

export default async function HakAksesPage() {
  return <RoleMatrix roles={await listRoles()} />
}
