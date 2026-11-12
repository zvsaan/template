import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common"
import type { Response } from "express"

/** Semua error dikembalikan dalam satu bentuk: `{ statusCode, message }`. */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>()

    if (exception instanceof HttpException) {
      const body = exception.getResponse()
      const message = typeof body === "string" ? body : (body as { message?: string | string[] }).message
      return res.status(exception.getStatus()).json({ statusCode: exception.getStatus(), message })
    }

    console.error(exception)
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ statusCode: HttpStatus.INTERNAL_SERVER_ERROR, message: "Terjadi kesalahan di server" })
  }
}
