import { ClientList } from "@/components/clients/ClientList"
import { listClients } from "@/services/clients"

export const metadata = { title: "Klien" }

export default async function KlienPage() {
  return <ClientList clients={await listClients()} />
}
