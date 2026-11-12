import type { Client } from "@zenith/shared"

import { clients } from "@/data/clients"
import { orders } from "@/data/orders"
import { projects } from "@/data/projects"
import { hitungPesanan } from "./orders"

export interface ClientRow extends Client {
  jumlahProyek: number
  jumlahPesanan: number
  /** Total nilai pesanan yang tidak dibatalkan. */
  nilaiPesanan: number
}

export async function listClients(): Promise<ClientRow[]> {
  return clients.map((c) => {
    const milik = orders.filter((o) => o.klienId === c.id && o.status !== "Dibatalkan")
    return {
      ...c,
      jumlahProyek: projects.filter((p) => p.klienId === c.id).length,
      jumlahPesanan: milik.length,
      nilaiPesanan: milik.reduce((t, o) => t + hitungPesanan(o).total, 0),
    }
  })
}
