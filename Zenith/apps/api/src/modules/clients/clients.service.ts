import { Injectable, NotFoundException } from "@nestjs/common"
import type { Client } from "@zenith/shared"

import { paginate, type PageQuery } from "../../common/pagination"
import type { CreateClientDto } from "./dto/create-client.dto"

/**
 * Contoh modul lengkap. Data disimpan di memori supaya kerangka ini bisa
 * langsung dijalankan tanpa database — ganti array `clients` dengan repository
 * (Prisma/TypeORM) saat proyek sudah punya database.
 */
@Injectable()
export class ClientsService {
  private clients: Client[] = [
    {
      id: "c-01",
      kode: "KLN-001",
      nama: "Rina Marlina",
      perusahaan: "PT Sinar Teknologi",
      email: "rina@sinartek.co.id",
      telepon: "0812 1100 2201",
      kota: "Jakarta",
      segmen: "Korporat",
      aktif: true,
      bergabung: "2025-02-14",
    },
  ]

  findAll(query: PageQuery) {
    return paginate(this.clients, query)
  }

  findOne(id: string) {
    const client = this.clients.find((c) => c.id === id)
    if (!client) throw new NotFoundException(`Klien ${id} tidak ditemukan`)
    return client
  }

  create(dto: CreateClientDto) {
    const nomor = this.clients.length + 1
    const client: Client = {
      ...dto,
      id: `c-${String(nomor).padStart(2, "0")}`,
      kode: `KLN-${String(nomor).padStart(3, "0")}`,
      aktif: true,
      bergabung: new Date().toISOString().slice(0, 10),
    }
    this.clients.push(client)
    return client
  }
}
