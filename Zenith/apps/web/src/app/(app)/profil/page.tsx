import { ProfileView } from "@/components/profile/ProfileView"
import { listProjects } from "@/services/projects"

export const metadata = { title: "Profil" }

export default async function ProfilPage() {
  const projects = await listProjects()
  return <ProfileView projects={projects.filter((p) => p.tim.includes("u-02")).slice(0, 4)} />
}
