import { Module } from "@nestjs/common"

import { HealthModule } from "./health/health.module"
import { ClientsModule } from "./modules/clients/clients.module"

/** Daftarkan modul fitur baru di sini (lihat modules/clients sebagai pola). */
@Module({
  imports: [HealthModule, ClientsModule],
})
export class AppModule {}
