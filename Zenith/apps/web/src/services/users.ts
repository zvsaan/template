import type { Role, User } from "@zenith/shared"

import { roles, users } from "@/data/users"

export interface UserRow extends User {
  role: Role
}

export interface RoleRow extends Role {
  jumlahPengguna: number
}

export async function listUsers(): Promise<UserRow[]> {
  return users.map((u) => ({ ...u, role: roles.find((r) => r.id === u.roleId)! }))
}

export async function listRoles(): Promise<RoleRow[]> {
  return roles.map((r) => ({ ...r, jumlahPengguna: users.filter((u) => u.roleId === r.id).length }))
}
