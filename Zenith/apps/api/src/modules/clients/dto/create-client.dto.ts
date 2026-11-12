import { IsEmail, IsIn, IsNotEmpty, IsString } from "class-validator"
import type { ClientSegment } from "@zenith/shared"

const SEGMENTS: ClientSegment[] = ["Korporat", "UMKM", "Pemerintah", "Startup"]

export class CreateClientDto {
  @IsString()
  @IsNotEmpty()
  nama: string

  @IsString()
  @IsNotEmpty()
  perusahaan: string

  @IsEmail()
  email: string

  @IsString()
  telepon: string

  @IsString()
  kota: string

  @IsIn(SEGMENTS)
  segmen: ClientSegment
}
