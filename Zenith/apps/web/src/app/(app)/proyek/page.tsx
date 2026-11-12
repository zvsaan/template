import { ProjectBoard } from "@/components/projects/ProjectBoard"
import { listProjects } from "@/services/projects"

export const metadata = { title: "Proyek" }

export default async function ProyekPage() {
  return <ProjectBoard projects={await listProjects()} />
}
