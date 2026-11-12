import type { Paginated } from "@zenith/shared"

export interface PageQuery {
  page?: number
  pageSize?: number
}

/** Memotong array menjadi satu halaman. Ganti dengan skip/take di query
 *  database saat modul sudah memakai ORM. */
export function paginate<T>(items: T[], { page = 1, pageSize = 10 }: PageQuery): Paginated<T> {
  const start = (page - 1) * pageSize
  return { items: items.slice(start, start + pageSize), total: items.length, page, pageSize }
}
