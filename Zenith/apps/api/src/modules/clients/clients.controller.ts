import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common"

import { ClientsService } from "./clients.service"
import { CreateClientDto } from "./dto/create-client.dto"

/** GET /api/clients · GET /api/clients/:id · POST /api/clients */
@Controller("clients")
export class ClientsController {
  constructor(private readonly clients: ClientsService) {}

  @Get()
  findAll(@Query("page") page?: string, @Query("pageSize") pageSize?: string) {
    return this.clients.findAll({ page: Number(page) || 1, pageSize: Number(pageSize) || 10 })
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.clients.findOne(id)
  }

  @Post()
  create(@Body() dto: CreateClientDto) {
    return this.clients.create(dto)
  }
}
