import "reflect-metadata"
import { ValidationPipe } from "@nestjs/common"
import { NestFactory } from "@nestjs/core"

import { AppModule } from "./app.module"
import { HttpExceptionFilter } from "./common/http-exception.filter"
import { ResponseInterceptor } from "./common/response.interceptor"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.setGlobalPrefix("api")
  app.enableCors({ origin: (process.env.API_CORS_ORIGIN ?? "http://localhost:3000").split(",") })
  // DTO divalidasi otomatis; properti yang tidak dideklarasikan dibuang.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  app.useGlobalFilters(new HttpExceptionFilter())
  app.useGlobalInterceptors(new ResponseInterceptor())

  const port = Number(process.env.API_PORT ?? 4000)
  await app.listen(port)
  console.log(`API berjalan di http://localhost:${port}/api`)
}

void bootstrap()
