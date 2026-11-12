import { MONTHS_SHORT } from "@/lib/date"

/** Penjualan & pendapatan bulanan — dipakai Dashboard dan halaman Chart. */

const PENJUALAN_BULANAN = [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112]
const PENJUALAN = [180, 190, 170, 160, 175, 165, 170, 205, 230, 210, 240, 235]
const PENDAPATAN = [40, 30, 50, 40, 55, 40, 70, 100, 110, 120, 150, 140]
const PROFIT = [20, 25, 22, 30, 28, 35, 40, 38, 45, 50, 48, 55]

export const monthlySales = MONTHS_SHORT.map((bulan, i) => ({ bulan, penjualan: PENJUALAN_BULANAN[i] }))

export const monthlyStats = MONTHS_SHORT.map((bulan, i) => ({
  bulan,
  penjualan: PENJUALAN[i],
  pendapatan: PENDAPATAN[i],
  profit: PROFIT[i],
}))

export const statSeries = [
  { key: "penjualan", name: "Penjualan" },
  { key: "pendapatan", name: "Pendapatan" },
  { key: "profit", name: "Profit" },
]

export type OrderStatus = "Terkirim" | "Pending" | "Dibatalkan"

export const recentOrders: {
  id: number
  produk: string
  varian: string
  kategori: string
  harga: string
  status: OrderStatus
}[] = [
  {
    id: 1,
    produk: "MacBook Pro 13”",
    varian: "2 Varian",
    kategori: "Laptop",
    harga: "Rp 36.900.000",
    status: "Terkirim",
  },
  {
    id: 2,
    produk: "Apple Watch Ultra",
    varian: "1 Varian",
    kategori: "Jam",
    harga: "Rp 13.500.000",
    status: "Pending",
  },
  {
    id: 3,
    produk: "iPhone 15 Pro Max",
    varian: "2 Varian",
    kategori: "Smartphone",
    harga: "Rp 24.900.000",
    status: "Terkirim",
  },
  {
    id: 4,
    produk: "iPad Pro 3rd Gen",
    varian: "2 Varian",
    kategori: "Elektronik",
    harga: "Rp 22.000.000",
    status: "Dibatalkan",
  },
  {
    id: 5,
    produk: "AirPods Pro 2",
    varian: "1 Varian",
    kategori: "Aksesoris",
    harga: "Rp 3.900.000",
    status: "Terkirim",
  },
]

export const customerCountries = [
  { name: "Indonesia", value: 79, flag: "🇮🇩" },
  { name: "Singapura", value: 23, flag: "🇸🇬" },
  { name: "Malaysia", value: 12, flag: "🇲🇾" },
]
