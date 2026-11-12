import { OrderForm } from "@/components/orders/OrderForm"
import { listClients } from "@/services/clients"
import { listProducts } from "@/services/orders"

export const metadata = { title: "Tambah Pesanan" }

export default async function TambahPesananPage() {
  const [clients, products] = await Promise.all([listClients(), listProducts()])
  return <OrderForm clients={clients.filter((c) => c.aktif)} products={products} />
}
