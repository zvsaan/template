import { PPN, type Client, type Order, type Product } from "@zenith/shared"

import { clients } from "@/data/clients"
import { orders, products } from "@/data/orders"

/**
 * Lapisan data Pesanan. Halaman hanya memanggil fungsi di sini — tidak pernah
 * membaca `@/data` langsung. Saat API NestJS siap, ganti isi fungsi dengan
 * `fetch` ke endpoint yang sesuai; halaman tidak perlu diubah.
 */

export interface OrderLine {
  produk: Product
  qty: number
  diskon: number
  subtotal: number
}

export interface OrderRow extends Order {
  klien: Client
  lines: OrderLine[]
  subtotal: number
  pajak: number
  total: number
  jumlahItem: number
}

const produkById = (id: string) => products.find((p) => p.id === id)!
const klienById = (id: string) => clients.find((c) => c.id === id)!

/** Rincian & total satu pesanan — total tidak pernah disimpan, selalu dihitung. */
export function hitungPesanan(order: Order): OrderRow {
  const lines = order.items.map((it) => {
    const produk = produkById(it.produkId)
    const diskon = it.diskon ?? 0
    return { produk, qty: it.qty, diskon, subtotal: Math.round(produk.harga * it.qty * (1 - diskon)) }
  })
  const subtotal = lines.reduce((t, l) => t + l.subtotal, 0)
  const pajak = Math.round(subtotal * PPN)
  return {
    ...order,
    klien: klienById(order.klienId),
    lines,
    subtotal,
    pajak,
    total: subtotal + pajak,
    jumlahItem: lines.reduce((t, l) => t + l.qty, 0),
  }
}

export async function listOrders(): Promise<OrderRow[]> {
  return orders.map(hitungPesanan)
}

export async function getOrder(id: string): Promise<OrderRow | null> {
  const order = orders.find((o) => o.id === id || o.nomor === id)
  return order ? hitungPesanan(order) : null
}

export async function listProducts(): Promise<Product[]> {
  return products
}
