import type { Client, Project, User } from "@zenith/shared"

import { clients } from "@/data/clients"
import { projects } from "@/data/projects"
import { users } from "@/data/users"

export interface ProjectRow extends Project {
  klien: Client
  anggota: User[]
}

export async function listProjects(): Promise<ProjectRow[]> {
  return projects.map((p) => ({
    ...p,
    klien: clients.find((c) => c.id === p.klienId)!,
    anggota: p.tim.map((id) => users.find((u) => u.id === id)!),
  }))
}
