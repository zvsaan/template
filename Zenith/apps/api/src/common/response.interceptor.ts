import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common"
import type { ApiResponse } from "@zenith/shared"
import { map, type Observable } from "rxjs"

/** Membungkus setiap respons sukses menjadi `{ data }` — bentuk yang sama
 *  dengan tipe ApiResponse di packages/shared. */
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<ApiResponse<T>> {
    return next.handle().pipe(map((data) => ({ data })))
  }
}
