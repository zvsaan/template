import { UserList } from "@/components/settings/UserList"
import { listRoles, listUsers } from "@/services/users"

export const metadata = { title: "Pengguna" }

export default async function PenggunaPage() {
  const [users, roles] = await Promise.all([listUsers(), listRoles()])
  return <UserList users={users} roles={roles} />
}
